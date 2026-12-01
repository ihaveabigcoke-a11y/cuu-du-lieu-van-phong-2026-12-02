"""Local Muse.ai OTP login helper (CDP + Chromium + user-provided OTP reader).

Reads user-supplied `email | otp_url` entries, launches a persistent Chromium
profile (with optional Touch VPN extension or proxy), detects any CAPTCHA or
human-verification gate and stops immediately for the user, or fills the email,
polls the user's OTP JSON endpoint for a newly arrived code, enters it, and
reports a sanitized status summary.

Never stores or prints plaintext OTP codes, secret URL keys, or session cookies.
"""

from __future__ import annotations

import argparse
import asyncio
import base64
import contextlib
import glob
import json
import os
import re
import socket
import subprocess
import sys
import time
from collections.abc import Callable
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from urllib.parse import parse_qsl, urlencode, urlparse, urlunparse

import requests
import websockets

TOUCH_VPN_ID = "bihmplhobchoageeokmgbdihknkjbknd"
MUSE_HOME_URL = "https://muse.ai"
EXIT_OK = 0
EXIT_ERROR = 1
EXIT_HUMAN_GATE = 2

_OTP_RE = re.compile(r"\b(\d{4,8})\b")


@dataclass(frozen=True)
class AccountEntry:
    email: str
    otp_read_url: str
    otp_api_url: str


@dataclass(frozen=True)
class OtpState:
    status: str
    otp: str
    subject: str
    sender: str
    received_at: str


def mask_email(email: str) -> str:
    """Return a masked representation of an address."""
    email = email.strip()
    if "@" not in email:
        return "***"
    local, domain = email.split("@", 1)
    if len(local) <= 2:
        masked_local = "*" * max(1, len(local))
    else:
        masked_local = f"{local[0]}***{local[-1]}"
    return f"{masked_local}@{domain}"


def redact_url(url: str) -> str:
    """Strip sensitive query parameters such as `key`, `token`, `secret` from a URL."""
    parsed = urlparse(url.strip())
    if not parsed.scheme or not parsed.netloc:
        return "<invalid-url>"
    safe_params = []
    for k, v in parse_qsl(parsed.query, keep_blank_values=True):
        low = k.lower()
        if any(tok in low for tok in ("key", "token", "secret", "pass", "auth", "otp", "code")):
            safe_params.append((k, "<REDACTED>"))
        elif low == "email" and "@" in v:
            safe_params.append((k, mask_email(v)))
        else:
            safe_params.append((k, v))
    return urlunparse(parsed._replace(query=urlencode(safe_params)))


def to_otp_api_url(url: str) -> str:
    """Convert a read endpoint URL to an OTP endpoint URL."""
    parsed = urlparse(url.strip())
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError(f"URL OTP khong hop le: {redact_url(url)}")
    path = parsed.path or "/"
    if path.rstrip("/").endswith("/read"):
        new_path = re.sub(r"/read/?$", "/otp", path)
        return urlunparse(parsed._replace(path=new_path))
    return url.strip()


def parse_account_line(line: str) -> AccountEntry | None:
    """Parse `email | otp_url` (or bare `/read?...&email=...`). Returns None for blank/comment."""
    cleaned = line.strip()
    if not cleaned or cleaned.startswith("#"):
        return None
    if "|" in cleaned:
        left, right = cleaned.split("|", 1)
        email = left.strip()
        raw_url = right.strip()
    else:
        raw_url = cleaned
        qs = dict(parse_qsl(urlparse(raw_url).query))
        email = qs.get("email", "").strip()
    if not email or "@" not in email:
        raise ValueError("Thieu email hop le trong dong tai khoan.")
    if not raw_url:
        raise ValueError(f"Thieu link OTP cho {mask_email(email)}.")
    api_url = to_otp_api_url(raw_url)
    return AccountEntry(email=email, otp_read_url=raw_url, otp_api_url=api_url)


def load_account_entries(account: str | None, file_path: Path | None) -> list[AccountEntry]:
    """Load account entries from CLI `--account`, `MUSE_ACCOUNT` env var, or `--file`."""
    lines: list[str] = []
    if account:
        lines.extend(account.splitlines())
    elif os.environ.get("MUSE_ACCOUNT"):
        lines.extend(os.environ["MUSE_ACCOUNT"].splitlines())
    elif file_path:
        lines.extend(file_path.read_text(encoding="utf-8").splitlines())
    else:
        raise ValueError("Can --account, bien moi truong MUSE_ACCOUNT, hoac --file.")
    entries = [entry for raw in lines if (entry := parse_account_line(raw)) is not None]
    if not entries:
        raise ValueError("Khong tim thay dong tai khoan nao.")
    return entries


def extract_otp_digits(raw: Any) -> str:
    """Normalize an OTP field into 4-8 digits, or empty string if absent."""
    if raw is None:
        return ""
    text = str(raw).strip()
    if not text or set(text) == {"-"}:
        return ""
    if text.isdigit() and 4 <= len(text) <= 8:
        return text
    match = _OTP_RE.search(text)
    return match.group(1) if match else ""


def fetch_otp_state(otp_api_url: str, timeout: float = 15.0) -> OtpState:
    """Query the user's OTP JSON endpoint without logging URL secrets or OTP digits."""
    try:
        resp = requests.get(
            otp_api_url,
            timeout=timeout,
            headers={"Cache-Control": "no-cache", "Accept": "application/json"},
        )
        resp.raise_for_status()
        data = resp.json()
    except requests.RequestException as exc:
        raise RuntimeError(f"Loi ket noi link OTP ({redact_url(otp_api_url)}): {type(exc).__name__}") from exc
    except ValueError as exc:
        raise RuntimeError(f"Link OTP khong tra JSON hop le ({redact_url(otp_api_url)}).") from exc

    if not isinstance(data, dict):
        raise RuntimeError("Phan hoi OTP khong phai object JSON.")

    return OtpState(
        status=str(data.get("status") or ""),
        otp=extract_otp_digits(data.get("otp")),
        subject=str(data.get("subject") or ""),
        sender=str(data.get("from") or ""),
        received_at=str(data.get("receivedAt") or ""),
    )


def wait_for_new_otp(
    otp_api_url: str,
    baseline: OtpState | None,
    *,
    timeout_s: float = 90.0,
    poll_s: float = 3.0,
    fetcher: Callable[[str], OtpState] = fetch_otp_state,
    sleeper: Callable[[float], None] = time.sleep,
) -> OtpState:
    """Poll until a fresh non-empty OTP arrives compared to `baseline`."""
    deadline = time.monotonic() + timeout_s
    before_pair = (baseline.otp, baseline.received_at) if baseline else ("", "")
    while True:
        state = fetcher(otp_api_url)
        if state.otp:
            current_pair = (state.otp, state.received_at)
            if not baseline or not baseline.otp or current_pair != before_pair:
                return state
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise TimeoutError(f"Het {int(timeout_s)}s cho OTP moi tu {redact_url(otp_api_url)}.")
        sleeper(min(poll_s, remaining))


def detect_human_gate_in_snapshot(snapshot: dict[str, Any] | None) -> str | None:
    """Detect CAPTCHA, Cloudflare/anti-bot challenge, or payment prompt in a page snapshot."""
    if not snapshot:
        return None
    url = str(snapshot.get("url") or "").lower()
    title = str(snapshot.get("title") or "").lower()
    text = str(snapshot.get("text") or "").lower()
    captcha_selectors = int(snapshot.get("captchaSelectors") or 0)
    iframe_srcs = [str(s).lower() for s in (snapshot.get("iframeSrcs") or [])]

    if captcha_selectors > 0:
        return "Phat hien phan tu CAPTCHA / sitekey tren trang."
    if any(tok in src for src in iframe_srcs for tok in ("captcha", "turnstile", "hcaptcha", "recaptcha", "challenges.cloudflare.com")):
        return "Phat hien iframe CAPTCHA / xac minh nguoi dung."
    if "challenges.cloudflare.com" in url or "just a moment" in title or "verify you are human" in text:
        return "Phat hien man hinh xac minh Cloudflare / nguoi dung."
    if any(tok in text for tok in ("complete captcha", "solve the puzzle", "security check required", "unusual activity")):
        return "Phat hien yeu cau kiem tra bao mat / captcha."
    if any(tok in text for tok in ("payment required", "add a payment method", "credit card number")):
        return "Phat hien yeu cau thanh toan."
    return None


def find_chromium(configured: str = "") -> str:
    """Locate Playwright Chromium or local Chrome on Windows/POSIX."""
    candidates: list[str] = []
    if configured:
        candidates.append(configured)
    if os.environ.get("HERMES_CHROMIUM_PATH"):
        candidates.append(os.environ["HERMES_CHROMIUM_PATH"])

    local_app = os.environ.get("LOCALAPPDATA", "")
    if local_app:
        patterns = [
            os.path.join(local_app, "ms-playwright", "chromium-*", "chrome-win64", "chrome.exe"),
            os.path.join(local_app, "ms-playwright", "chromium-*", "chrome-win", "chrome.exe"),
        ]
        for pattern in patterns:
            candidates.extend(sorted(glob.glob(pattern), reverse=True))

    candidates.extend([
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    ])
    for candidate in candidates:
        if candidate and Path(candidate).is_file():
            return candidate
    raise FileNotFoundError("Khong tim thay Chromium/Chrome. Truyen --chromium <duong-dan>.")


def _free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


class CDPTarget:
    """Minimal async CDP WebSocket client bound to one browser page/target."""

    def __init__(self, ws_url: str) -> None:
        self.ws_url = ws_url
        self._ws: Any = None
        self._next_id = 0

    async def connect(self) -> None:
        self._ws = await websockets.connect(self.ws_url, max_size=32 * 1024 * 1024)
        await self.send("Page.enable")
        await self.send("Runtime.enable")

    async def close(self) -> None:
        if self._ws is not None:
            with contextlib.suppress(Exception):
                await self._ws.close()
            self._ws = None

    async def send(self, method: str, params: dict[str, Any] | None = None, timeout: float = 20.0) -> dict[str, Any]:
        if self._ws is None:
            raise RuntimeError("CDP WebSocket chua ket noi.")
        self._next_id += 1
        cmd_id = self._next_id
        payload = {"id": cmd_id, "method": method, "params": params or {}}
        await self._ws.send(json.dumps(payload))
        deadline = time.monotonic() + timeout
        while True:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise TimeoutError(f"CDP timeout cho lenh {method}.")
            raw = await asyncio.wait_for(self._ws.recv(), timeout=remaining)
            msg = json.loads(raw)
            if msg.get("id") != cmd_id:
                continue
            if "error" in msg:
                raise RuntimeError(f"CDP error {method}: {msg['error']}")
            return msg.get("result") or {}

    async def evaluate(self, expression: str, *, await_promise: bool = False, timeout: float = 20.0) -> Any:
        res = await self.send(
            "Runtime.evaluate",
            {
                "expression": expression,
                "returnByValue": True,
                "awaitPromise": await_promise,
            },
            timeout=timeout,
        )
        if "exceptionDetails" in res:
            details = res["exceptionDetails"]
            exc_obj = details.get("exception") or {}
            desc = exc_obj.get("description") or exc_obj.get("value") or details.get("text") or "JS evaluation error"
            raise RuntimeError(desc)
        return (res.get("result") or {}).get("value")

    async def navigate(self, url: str) -> None:
        await self.send("Page.navigate", {"url": url})

    async def screenshot(self, path: Path) -> None:
        res = await self.send("Page.captureScreenshot", {"format": "png"})
        data = base64.b64decode(res["data"])
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)

    async def insert_text(self, text: str) -> None:
        await self.send("Input.insertText", {"text": text})

    async def press_enter(self) -> None:
        for event_type in ("keyDown", "keyUp"):
            await self.send(
                "Input.dispatchKeyEvent",
                {
                    "type": event_type,
                    "key": "Enter",
                    "code": "Enter",
                    "windowsVirtualKeyCode": 13,
                    "nativeVirtualKeyCode": 13,
                },
            )


class ChromiumSession:
    """Launches Chromium with a persistent profile directory and manages CDP targets."""

    def __init__(
        self,
        *,
        chromium_path: str,
        profile_dir: Path,
        extension_dir: Path | None = None,
        proxy: str = "",
        keep_open: bool = False,
    ) -> None:
        self.chromium_path = chromium_path
        self.profile_dir = profile_dir
        self.extension_dir = extension_dir
        self.proxy = proxy
        self.keep_open = keep_open
        self.port = _free_port()
        self.proc: subprocess.Popen[bytes] | None = None

    def start(self) -> None:
        self.profile_dir.mkdir(parents=True, exist_ok=True)
        args = [
            self.chromium_path,
            f"--user-data-dir={self.profile_dir}",
            f"--remote-debugging-port={self.port}",
            "--no-first-run",
            "--no-default-browser-check",
            "--disable-background-timer-throttling",
            "--disable-renderer-backgrounding",
            "--disable-features=AutomationControlled",
        ]
        if self.proxy:
            args.append(f"--proxy-server={self.proxy}")
        if self.extension_dir:
            ext_str = str(self.extension_dir)
            args.extend([
                f"--disable-extensions-except={ext_str}",
                f"--load-extension={ext_str}",
            ])
        args.append("about:blank")
        self.proc = subprocess.Popen(
            args,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    def wait_devtools(self, timeout_s: float = 20.0) -> list[dict[str, Any]]:
        deadline = time.monotonic() + timeout_s
        while time.monotonic() < deadline:
            if self.proc and self.proc.poll() is not None:
                raise RuntimeError(f"Chromium thoat som voi ma {self.proc.returncode}.")
            try:
                resp = requests.get(f"http://127.0.0.1:{self.port}/json/list", timeout=2.0)
                if resp.ok:
                    targets = resp.json()
                    if isinstance(targets, list):
                        return targets
            except requests.RequestException:
                pass
            time.sleep(0.3)
        raise TimeoutError("Het thoi gian cho DevTools cua Chromium.")

    def new_tab_ws_url(self, url: str = "about:blank") -> tuple[str, str]:
        resp = requests.put(f"http://127.0.0.1:{self.port}/json/new?{url}", timeout=5.0)
        if not resp.ok:
            resp = requests.get(f"http://127.0.0.1:{self.port}/json/new?{url}", timeout=5.0)
        resp.raise_for_status()
        info = resp.json()
        return info["id"], info["webSocketDebuggerUrl"]

    def close_tab(self, target_id: str) -> None:
        with contextlib.suppress(Exception):
            requests.get(f"http://127.0.0.1:{self.port}/json/close/{target_id}", timeout=3.0)

    def first_page_ws_url(self) -> str:
        targets = self.wait_devtools()
        for t in targets:
            if t.get("type") == "page" and t.get("webSocketDebuggerUrl"):
                return t["webSocketDebuggerUrl"]
        _, ws_url = self.new_tab_ws_url("about:blank")
        return ws_url

    def shutdown(self) -> None:
        if self.keep_open or not self.proc:
            return
        if self.proc.poll() is None:
            self.proc.terminate()
            try:
                self.proc.wait(timeout=8)
            except subprocess.TimeoutExpired:
                self.proc.kill()


JS_SNAPSHOT = r"""(() => {
  const text = (document.body?.innerText || '').slice(0, 4000);
  const iframes = [...document.querySelectorAll('iframe')].map(f => f.src || f.title || '').filter(Boolean);
  const captchaSelectors = document.querySelectorAll(
    'iframe[src*="captcha"], iframe[src*="turnstile"], iframe[src*="hcaptcha"], iframe[src*="recaptcha"], [data-sitekey], input[name="captcha"]'
  ).length;
  const visible = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const inputs = [...document.querySelectorAll('input, textarea')].filter(visible).map((el, idx) => ({
    idx,
    tag: el.tagName.toLowerCase(),
    type: (el.type || '').toLowerCase(),
    name: el.name || '',
    id: el.id || '',
    placeholder: el.placeholder || '',
    autocomplete: el.autocomplete || '',
    maxLength: el.maxLength,
    ariaLabel: el.getAttribute('aria-label') || '',
    dataTestId: el.getAttribute('data-testid') || '',
    valueLen: (el.value || '').length,
  }));
  const buttons = [...document.querySelectorAll('button, a, [role="button"]')].filter(visible).map((el, idx) => ({
    idx,
    tag: el.tagName.toLowerCase(),
    type: (el.type || '').toLowerCase(),
    disabled: !!el.disabled,
    text: (el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 100),
    href: el.tagName === 'A' ? (el.getAttribute('href') || '') : '',
  })).filter(b => b.text);
  return {
    url: location.href,
    path: location.pathname,
    title: document.title,
    readyState: document.readyState,
    text,
    iframeSrcs: iframes,
    captchaSelectors,
    inputs,
    buttons: buttons.slice(0, 40),
  };
})()"""


def _js_click_button(patterns: list[str]) -> str:
    pats = json.dumps(patterns)
    return f"""(() => {{
  const pats = {pats}.map(p => new RegExp(p, 'i'));
  const visible = el => {{
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !el.disabled;
  }};
  const candidates = [...document.querySelectorAll('button, a, [role="button"]')].filter(visible);
  for (const re of pats) {{
    const hit = candidates.find(el => re.test((el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim()));
    if (hit) {{
      hit.click();
      return (hit.innerText || hit.textContent || hit.getAttribute('aria-label') || '').trim();
    }}
  }}
  return null;
}})()"""


def _js_click_submit_near_focused(patterns: list[str]) -> str:
    pats = json.dumps(patterns)
    return f"""(() => {{
  const pats = {pats}.map(p => new RegExp(p, 'i'));
  const visible = el => {{
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !el.disabled;
  }};
  const activeForm = document.activeElement?.closest?.('form') || document;
  const scopeButtons = [...activeForm.querySelectorAll('button, [role="button"]')].filter(visible);
  const allButtons = [...document.querySelectorAll('button, [role="button"]')].filter(visible);
  for (const pool of [scopeButtons, allButtons]) {{
    const submitBtn = pool.find(el => (el.type || '').toLowerCase() === 'submit');
    if (submitBtn) {{
      submitBtn.click();
      return (submitBtn.innerText || submitBtn.textContent || 'submit').trim();
    }}
    for (const re of pats) {{
      const hit = pool.find(el => re.test((el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim()));
      if (hit) {{
        hit.click();
        return (hit.innerText || hit.textContent || hit.getAttribute('aria-label') || '').trim();
      }}
    }}
  }}
  return null;
}})()"""


def _js_set_input_value(selector_js: str, value: str) -> str:
    return f"""(() => {{
  const el = {selector_js};
  if (!el) return false;
  el.focus();
  const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (setter) setter.call(el, {json.dumps(value)});
  else el.value = {json.dumps(value)};
  el.dispatchEvent(new Event('input', {{ bubbles: true }}));
  el.dispatchEvent(new Event('change', {{ bubbles: true }}));
  return (el.value || '').length;
}})()"""


JS_FOCUS_EMAIL = r"""(() => {
  const visible = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const inputs = [...document.querySelectorAll('input')].filter(visible);
  const hit = inputs.find(i => (i.type || '').toLowerCase() === 'email')
    || inputs.find(i => /email|e-mail/i.test((i.name || '') + ' ' + (i.placeholder || '') + ' ' + (i.autocomplete || '') + ' ' + (i.getAttribute('aria-label') || '')));
  if (!hit) return false;
  hit.focus();
  return true;
})()"""


JS_OTP_INPUTS_INFO = r"""(() => {
  const visible = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const inputs = [...document.querySelectorAll('input')].filter(visible);
  const otpBoxes = inputs.filter(i =>
    i.autocomplete === 'one-time-code'
    || i.maxLength === 1
    || /otp|code|verification|token/i.test((i.name || '') + ' ' + (i.placeholder || '') + ' ' + (i.getAttribute('aria-label') || '') + ' ' + (i.getAttribute('data-testid') || ''))
  );
  return { count: otpBoxes.length, allCount: inputs.length };
})()"""


def _js_fill_otp_boxes(code: str) -> str:
    return f"""(() => {{
  const code = {json.dumps(code)};
  const visible = el => {{
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  }};
  const inputs = [...document.querySelectorAll('input')].filter(visible);
  const boxes = inputs.filter(i =>
    i.autocomplete === 'one-time-code'
    || i.maxLength === 1
    || /otp|code|verification|token/i.test((i.name || '') + ' ' + (i.placeholder || '') + ' ' + (i.getAttribute('aria-label') || '') + ' ' + (i.getAttribute('data-testid') || ''))
  );
  const targets = boxes.length ? boxes : inputs;
  if (!targets.length) return {{ ok: false, count: 0 }};
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  if (targets.length >= code.length && targets.every(t => t.maxLength === 1 || targets.length >= 4)) {{
    for (let i = 0; i < code.length; i++) {{
      const el = targets[i];
      el.focus();
      if (setter) setter.call(el, code[i]);
      else el.value = code[i];
      el.dispatchEvent(new Event('input', {{ bubbles: true }}));
      el.dispatchEvent(new Event('change', {{ bubbles: true }}));
    }}
    return {{ ok: true, mode: 'multi', count: code.length }};
  }}
  const el = targets[0];
  el.focus();
  if (setter) setter.call(el, code);
  else el.value = code;
  el.dispatchEvent(new Event('input', {{ bubbles: true }}));
  el.dispatchEvent(new Event('change', {{ bubbles: true }}));
  return {{ ok: true, mode: 'single', count: 1 }};
}})()"""


JS_IS_LOGGED_IN = r"""(() => {
  const path = location.pathname || '';
  const hasComposer = !!document.querySelector('textarea[placeholder], [data-testid*="prompt"], [data-testid="message-input"]');
  const hasNewThread = path.startsWith('/thread/') || path === '/';
  const loginHints = [...document.querySelectorAll('button, a')].some(el =>
    /^(sign in|log in|continue with email)$/i.test((el.innerText || el.textContent || '').trim())
  );
  const hasUserAvatar = !!document.querySelector('button[aria-label="Settings"], [data-testid="user-menu"], [data-testid="sidebar"]');
  return Boolean(hasComposer && hasNewThread && (!loginHints || hasUserAvatar));
})()"""


async def connect_touch_vpn(session: ChromiumSession, extension_dir: Path) -> None:
    """Open the verified Touch VPN popup in a temp tab, click Connect, wait for encryption."""
    manifest_path = extension_dir / "manifest.json"
    if not manifest_path.is_file():
        raise FileNotFoundError(f"Khong thay manifest.json trong {extension_dir}")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    popup_rel = ((manifest.get("action") or {}).get("default_popup") or "panel/index.html").lstrip("/")
    popup_url = f"chrome-extension://{TOUCH_VPN_ID}/{popup_rel}"

    target_id, ws_url = session.new_tab_ws_url(popup_url)
    tab = CDPTarget(ws_url)
    await tab.connect()
    try:
        deadline = time.monotonic() + 35.0
        clicked = False
        while time.monotonic() < deadline:
            state = await tab.evaluate("""(() => {
              const timer = document.querySelector('.timer')?.innerText || '';
              if (/encryption is enabled/i.test(timer)) return { status: 'connected' };
              const btn = [...document.querySelectorAll('*')].find(el => el.childElementCount === 0 && el.innerText?.trim() === 'Connect');
              if (btn) return { status: 'ready' };
              return { status: 'loading' };
            })()""")
            if isinstance(state, dict) and state.get("status") == "connected":
                print("[vpn] Touch VPN da ket noi.", flush=True)
                return
            if isinstance(state, dict) and state.get("status") == "ready" and not clicked:
                await tab.evaluate("""(() => {
                  const btn = [...document.querySelectorAll('*')].find(el => el.childElementCount === 0 && el.innerText?.trim() === 'Connect');
                  if (btn) (btn.parentElement || btn).click();
                })()""")
                clicked = True
            await asyncio.sleep(0.5)
        raise TimeoutError("Touch VPN chua bao ket noi sau 35s.")
    finally:
        await tab.close()
        session.close_tab(target_id)


async def wait_or_abort_human_gate(
    tab: CDPTarget,
    reason: str,
    *,
    no_wait_human: bool,
    screenshot_path: Path | None,
) -> None:
    """Stop immediately on CAPTCHA/human verification; optionally wait if interactive."""
    if screenshot_path:
        await tab.screenshot(screenshot_path)
    print(f"[gate] DUNG TU DONG: {reason}", flush=True)
    if no_wait_human:
        raise RuntimeError(f"HUMAN_GATE:{reason}")
    print("[gate] Hay tu xu ly tren cua so Chromium; script dang doi...", flush=True)
    deadline = time.monotonic() + 180.0
    while time.monotonic() < deadline:
        await asyncio.sleep(2.0)
        snap = await tab.evaluate(JS_SNAPSHOT)
        if not detect_human_gate_in_snapshot(snap):
            print("[gate] Da qua man xac minh, tiep tuc.", flush=True)
            return
    raise TimeoutError("Het 180s cho nguoi dung xu ly xac minh.")


async def wait_for_snapshot(
    tab: CDPTarget,
    predicate: Callable[[dict[str, Any]], bool],
    *,
    timeout_s: float = 20.0,
    no_wait_human: bool = False,
    screenshot_path: Path | None = None,
) -> dict[str, Any]:
    deadline = time.monotonic() + timeout_s
    last_snap: dict[str, Any] = {}
    while time.monotonic() < deadline:
        try:
            snap = await tab.evaluate(JS_SNAPSHOT)
        except Exception as exc:
            if any(tok in str(exc) for tok in ("Execution context", "Cannot find context")):
                await asyncio.sleep(0.4)
                continue
            raise
        if isinstance(snap, dict):
            last_snap = snap
            if gate := detect_human_gate_in_snapshot(snap):
                await wait_or_abort_human_gate(
                    tab, gate, no_wait_human=no_wait_human, screenshot_path=screenshot_path,
                )
            if predicate(snap):
                return snap
        await asyncio.sleep(0.4)
    return last_snap


def _has_email_input(snap: dict[str, Any]) -> bool:
    for inp in snap.get("inputs") or []:
        t = (inp.get("type") or "").lower()
        meta = f"{inp.get('name', '')} {inp.get('placeholder', '')} {inp.get('autocomplete', '')} {inp.get('ariaLabel', '')}".lower()
        if t == "email" or ("email" in meta and t in ("", "text")):
            return True
    return False


def _has_otp_input(snap: dict[str, Any]) -> bool:
    for inp in snap.get("inputs") or []:
        if inp.get("autocomplete") == "one-time-code" or inp.get("maxLength") == 1:
            return True
        meta = f"{inp.get('name', '')} {inp.get('placeholder', '')} {inp.get('ariaLabel', '')} {inp.get('dataTestId', '')}".lower()
        if any(k in meta for k in ("otp", "code", "verification")):
            return True
    text = (snap.get("text") or "").lower()
    return ("enter code" in text or "verification code" in text or "check your email" in text) and bool(snap.get("inputs"))


async def run_one_account(entry: AccountEntry, args: argparse.Namespace) -> dict[str, Any]:
    started = time.monotonic()
    ext_dir = Path(args.extension_dir) if args.extension_dir else None
    profile_dir = Path(args.profile_dir)
    screenshot_path = Path(args.screenshot) if args.screenshot else None
    chromium = find_chromium(args.chromium)

    session = ChromiumSession(
        chromium_path=chromium,
        profile_dir=profile_dir,
        extension_dir=ext_dir,
        proxy=args.proxy,
        keep_open=args.keep_open,
    )
    session.start()
    tab: CDPTarget | None = None
    try:
        ws_url = session.first_page_ws_url()
        if ext_dir:
            await connect_touch_vpn(session, ext_dir)

        tab = CDPTarget(ws_url)
        await tab.connect()
        await tab.navigate(args.url)

        snap = await wait_for_snapshot(
            tab,
            lambda s: s.get("readyState") in ("interactive", "complete")
            and (bool(s.get("buttons")) or bool(s.get("inputs")) or "muse" in (s.get("title") or "").lower()),
            timeout_s=25.0,
            no_wait_human=args.no_wait_human,
            screenshot_path=screenshot_path,
        )

        if args.inspect_only:
            # Wait briefly for hydration of SPA login controls
            await asyncio.sleep(2.5)
            snap = await tab.evaluate(JS_SNAPSHOT)
            if screenshot_path:
                await tab.screenshot(screenshot_path)
            sanitized = {
                "mode": "inspect-only",
                "url": snap.get("url"),
                "title": snap.get("title"),
                "human_gate": detect_human_gate_in_snapshot(snap),
                "already_logged_in": await tab.evaluate(JS_IS_LOGGED_IN),
                "inputs": snap.get("inputs"),
                "buttons": snap.get("buttons"),
                "text_preview": (snap.get("text") or "")[:600],
            }
            return sanitized

        # 1. Check if already logged in
        await asyncio.sleep(1.5)
        if await tab.evaluate(JS_IS_LOGGED_IN):
            if screenshot_path:
                await tab.screenshot(screenshot_path)
            return {
                "ok": True,
                "state": "already_logged_in",
                "masked_email": mask_email(entry.email),
                "url": await tab.evaluate("location.href"),
                "elapsed_s": round(time.monotonic() - started, 2),
            }

        # 2. Navigate to login form if on landing page
        if not _has_email_input(snap):
            clicked = await tab.evaluate(_js_click_button([
                r"^(sign in|log in|login)$",
                r"(sign in|log in|continue with email)",
            ]))
            if clicked:
                print(f"[auth] Da bam nut: {clicked}", flush=True)
            snap = await wait_for_snapshot(
                tab,
                lambda s: _has_email_input(s) or bool(s.get("buttons")),
                timeout_s=15.0,
                no_wait_human=args.no_wait_human,
                screenshot_path=screenshot_path,
            )
            if not _has_email_input(snap):
                clicked2 = await tab.evaluate(_js_click_button([
                    r"continue with email",
                    r"email",
                    r"sign in",
                    r"log in",
                ]))
                if clicked2:
                    print(f"[auth] Da bam nut tiep: {clicked2}", flush=True)
                snap = await wait_for_snapshot(
                    tab,
                    _has_email_input,
                    timeout_s=15.0,
                    no_wait_human=args.no_wait_human,
                    screenshot_path=screenshot_path,
                )

        if not _has_email_input(snap):
            if screenshot_path:
                await tab.screenshot(screenshot_path)
            raise RuntimeError(f"Khong tim thay o nhap email tren trang ({snap.get('url')}).")

        # 3. Snapshot baseline OTP BEFORE submitting email
        baseline = fetch_otp_state(entry.otp_api_url)
        print(f"[otp] Da chup moc truoc khi gui mail cho {mask_email(entry.email)}.", flush=True)

        # 4. Fill email & submit
        focused = await tab.evaluate(JS_FOCUS_EMAIL)
        if not focused:
            raise RuntimeError("Khong focus duoc o email.")
        filled_len = await tab.evaluate(_js_set_input_value(
            "document.activeElement",
            entry.email,
        ))
        if not filled_len:
            await tab.insert_text(entry.email)

        clicked_submit = await tab.evaluate(_js_click_submit_near_focused([
            r"^(continue|continue with email|send code|next|submit)$",
            r"(continue|send|next|submit)",
        ]))
        if not clicked_submit:
            await tab.press_enter()
        print(f"[auth] Da gui email {mask_email(entry.email)} (action={clicked_submit or 'Enter'}).", flush=True)

        # 5. Wait for OTP input screen (checking human gate continuously)
        otp_snap = await wait_for_snapshot(
            tab,
            lambda s: _has_otp_input(s) or "check your email" in (s.get("text") or "").lower(),
            timeout_s=25.0,
            no_wait_human=args.no_wait_human,
            screenshot_path=screenshot_path,
        )
        if not _has_otp_input(otp_snap):
            if screenshot_path:
                await tab.screenshot(screenshot_path)
            btns = [b.get("text") for b in (otp_snap.get("buttons") or [])[:10]]
            inps = [(i.get("type"), i.get("placeholder") or i.get("ariaLabel") or i.get("name")) for i in (otp_snap.get("inputs") or [])]
            preview = (otp_snap.get("text") or "").replace("\n", " ")[:280]
            raise RuntimeError(f"Chua thay man hinh nhap ma OTP ({otp_snap.get('url')}) | inputs={inps} | buttons={btns} | text={preview}")

        # 6. Poll user's OTP link for fresh code
        print(f"[otp] Dang doi ma OTP moi cho {mask_email(entry.email)}...", flush=True)
        fresh = wait_for_new_otp(entry.otp_api_url, baseline, timeout_s=args.otp_timeout)
        print("[otp] Da nhan duoc ma OTP moi.", flush=True)

        # 7. Fill OTP (never log the digits)
        fill_res = await tab.evaluate(_js_fill_otp_boxes(fresh.otp))
        if not (isinstance(fill_res, dict) and fill_res.get("ok")):
            raise RuntimeError("Khong dien duoc ma OTP vao form.")

        await asyncio.sleep(0.5)
        verify_btn = await tab.evaluate(_js_click_submit_near_focused([
            r"^(verify|continue|submit|confirm)$",
            r"(verify|continue|confirm|submit)",
        ]))
        if not verify_btn:
            await tab.press_enter()

        # 8. Confirm logged-in state
        deadline = time.monotonic() + 30.0
        logged_in = False
        while time.monotonic() < deadline:
            snap = await tab.evaluate(JS_SNAPSHOT)
            if gate := detect_human_gate_in_snapshot(snap):
                await wait_or_abort_human_gate(
                    tab, gate, no_wait_human=args.no_wait_human, screenshot_path=screenshot_path,
                )
            if await tab.evaluate(JS_IS_LOGGED_IN):
                logged_in = True
                break
            await asyncio.sleep(0.6)

        if screenshot_path:
            await tab.screenshot(screenshot_path)
        if not logged_in:
            raise RuntimeError(f"Da nhap OTP nhung chua xac nhan vao duoc Muse ({snap.get('url')}).")

        return {
            "ok": True,
            "state": "logged_in",
            "masked_email": mask_email(entry.email),
            "url": await tab.evaluate("location.href"),
            "elapsed_s": round(time.monotonic() - started, 2),
        }
    finally:
        if tab:
            await tab.close()
        session.shutdown()


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Local Muse OTP login helper (CDP + persistent Chrome profile)")
    parser.add_argument("--account", help="Dong 'email | https://otp.../read?...' (uu tien MUSE_ACCOUNT env de tranh lo lich su lenh)")
    parser.add_argument("--file", type=Path, help="File danh sach 'email | otp_url'")
    parser.add_argument("--profile-dir", required=True, help="Thu muc Chromium user-data-dir")
    parser.add_argument("--extension-dir", default="", help="Thu muc extension Touch VPN da giai nen")
    parser.add_argument("--proxy", default="", help="Proxy cho Chromium (vd http://127.0.0.1:8080)")
    parser.add_argument("--chromium", default="", help="Duong dan chrome.exe / chromium")
    parser.add_argument("--url", default=MUSE_HOME_URL, help="Trang bat dau (mac dinh https://muse.ai)")
    parser.add_argument("--otp-timeout", type=float, default=90.0, help="Thoi gian toi da doi ma OTP (giay)")
    parser.add_argument("--screenshot", default="", help="Duong dan luu anh chup man hinh kiem tra")
    parser.add_argument("--inspect-only", action="store_true", help="Chi mo trang Muse va in danh sach nut/input DOM (khong gui email)")
    parser.add_argument("--no-wait-human", action="store_true", help="Dung ngay voi ma loi 2 neu gap CAPTCHA / xac minh nguoi dung")
    parser.add_argument("--keep-open", action="store_true", help="Giu cua so Chromium mo sau khi chay xong")
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        if args.inspect_only:
            entry = AccountEntry(email="inspect-only", otp_read_url="", otp_api_url="")
        else:
            entries = load_account_entries(args.account, args.file)
            entry = entries[0]
        result = asyncio.run(run_one_account(entry, args))
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return EXIT_OK
    except Exception as exc:
        msg = str(exc)
        if msg.startswith("HUMAN_GATE:"):
            print(json.dumps({"ok": False, "state": "human_gate", "reason": msg.removeprefix("HUMAN_GATE:")}, ensure_ascii=False, indent=2))
            return EXIT_HUMAN_GATE
        print(json.dumps({"ok": False, "state": "error", "error": msg}, ensure_ascii=False, indent=2), file=sys.stderr)
        return EXIT_ERROR


if __name__ == "__main__":
    raise SystemExit(main())
