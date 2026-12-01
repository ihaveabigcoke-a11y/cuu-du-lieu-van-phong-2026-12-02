#!/usr/bin/env python3
"""
Hermes Clip Multi-Role, Multi-Model Reel Orchestrator (for `run_workflow`).

Role -> Model Tier mapping (theo CLAUDE.md + .claude/agents/*.md):
  - trinh-sat     -> model="flash_lite"  (doc file, ffprobe, gom du kien)
  - bien-kich     -> model="inherit"     (viet kich ban, bang shot, goi prompt)
  - cham-doc-lap  -> model="pro"         (cham doc lap bang skill hermes-shot-approval)
  - tho-code      -> model="flash"       (luoi 3x2, BGM, cap nhat Remotion + render)
  - boss-phu      -> model="flash"       (soat lint/tsc, ffprobe, doi chieu chat luong)
  - browser       -> model="flash"       (kiem preview truc quan tren Remotion Studio)

Run via `run_workflow` tool:
  Args example:
    {
      "product": "den-sua",
      "version": "v8",
      "work_dir": ".claude/skill-work/den-sua-v8",
      "clips_dir": "C:/Users/ADMIN/Downloads/MeosuVideoQTshop-latest (1)/MeosuVideoQTshop-v5.2/outputs/Den_sua_v4_viral_hook",
      "composition_id": "DenSuaV8-Timeline",
      "out_mp4": "out/den-sua-v8-remotion.mp4",
      "mode": "post_clips"
    }
"""

import json
import os

product = args.get("product", "den-sua")
version = args.get("version", "v8")
work_dir = args.get("work_dir", f".claude/skill-work/{product}-{version}")
clips_dir = args.get(
    "clips_dir",
    "C:/Users/ADMIN/Downloads/MeosuVideoQTshop-latest (1)/MeosuVideoQTshop-v5.2/outputs/Den_sua_v4_viral_hook",
)
composition_id = args.get("composition_id", "DenSuaV8-Timeline")
out_mp4 = args.get("out_mp4", f"out/{product}-{version}-remotion.mp4")
mode = args.get("mode", "full_check")  # "prompt_only" | "post_clips" | "full_check"

phase("1. Trinh sat du lieu (flash_lite)")
recon = await agent(
    f"""Ban la trinh-sat (model flash_lite).
Kiem tra thu muc `{work_dir}` va thu muc clip `{clips_dir}`.
Liet ke:
1) Cac file goi prompt / EDL trong `{work_dir}`.
2) Danh sach file .mp4 moi nhat trong `{clips_dir}` (dung -LiteralPath trong PowerShell neu doc metadata).
Tra ve JSON dung schema.""",
    schema={
        "type": "object",
        "properties": {
            "prompt_files": {"type": "array", "items": {"type": "string"}},
            "clip_files": {"type": "array", "items": {"type": "string"}},
            "notes": {"type": "string"},
        },
        "required": ["prompt_files", "clip_files", "notes"],
    },
    role="trinh-sat (flash_lite)",
    type_name="trinh-sat",
    model="flash_lite",
)
log("Trinh sat:", json.dumps(recon, ensure_ascii=False))

if mode == "prompt_only":
    phase("2. Bien kich goi prompt (inherit) -> Cham doc lap (pro)")
    script_summary = await agent(
        f"""Ban la bien-kich. Doc `CLAUDE.md`, `.claude/skills/hermes-shot-approval/references/gu-dai-ca.md` va `{work_dir}` (neu da co thi ra soat, chua co thi viet `goi-{version}.md` va `meosu-{version}-delta.txt`).
Khong tu cham diem bo viet ra. Tra ve duong dan file va tom tat <= 8 dong.""",
        schema={"type": "string"},
        role="bien-kich (inherit)",
        type_name="bien-kich",
        model="inherit",
    )
    log("Bien kich:", script_summary)

    prompt_grade = await agent(
        f"""Ban la cham-doc-lap (model pro). Doc `.claude/skills/hermes-shot-approval/SKILL.md`, `references/gu-dai-ca.md`, `references/camera-angles.md` va cac file prompt trong `{work_dir}`.
Cham doc lap cong thuyet phuc 4 cau + rubric 7 tieu chi + diem bo /100. Khong doc diem tu cham.""",
        schema={
            "type": "object",
            "properties": {
                "gate_score": {"type": "integer"},
                "set_score": {"type": "number"},
                "verdict": {"type": "string"},
                "summary": {"type": "string"},
            },
            "required": ["gate_score", "set_score", "verdict", "summary"],
        },
        role="cham-doc-lap (pro)",
        type_name="cham-doc-lap",
        model="pro",
    )
    log("Cham doc lap prompt:", json.dumps(prompt_grade, ensure_ascii=False))
else:
    phase("2. Tho code tao luoi 3x2 (flash) -> Cham doc lap clip (pro)")
    grid_result = await agent(
        f"""Ban la tho-code (model flash).
Trong thu muc `remotion-reel/` hoac scratch, tao luoi 3x2 cho cac clip moi nhat can duyet trong `{clips_dir}` bang ffmpeg (`fps=6/<dur>,scale=240:-1,tile=3x2`, dung `-LiteralPath`).
Tra ve danh sach duong dan anh luoi 3x2.""",
        schema={"type": "array", "items": {"type": "string"}},
        role="tho-code (flash)",
        type_name="tho-code",
        model="flash",
    )
    log("Luoi 3x2:", grid_result)

    clip_grade = await agent(
        f"""Ban la cham-doc-lap (model pro).
Doc `.claude/skills/hermes-shot-approval/SKILL.md` (muc Che do duyet clip da ra) va xem tung anh luoi trong {json.dumps(grid_result)} bang `read_file`.
Cham tung clip (Giu/Cat/Lam lai/Bo) va chon doan giay dep nhat `start_s`..`end_s`.""",
        schema={"type": "string"},
        role="cham-doc-lap (pro)",
        type_name="cham-doc-lap",
        model="pro",
    )
    log("Cham doc lap clip:", clip_grade)

    phase("3. Tho code dung Remotion & render MP4 chuan -14 LUFS (flash)")
    render_report = await agent(
        f"""Ban la tho-code (model flash).
Can cu ket qua duyet clip (kiem tra G3: cung 1 dien vien va 1 dang san pham giua moi shot):
{clip_grade}
Cap nhat composition `{composition_id}` trong `remotion-reel/` (toi da 3-4 nhan chu theo cum, CTA o ~75% chieu cao), roi chay `node scripts/render-reel.mjs {composition_id} {out_mp4} --target-lufs=-14`.
Tra ve bao cao ngan kem duong dan MP4 va chi so LUFS.""",
        schema={"type": "string"},
        role="tho-code (flash)",
        type_name="tho-code",
        model="flash",
    )
    log("Tho code render:", render_report)

    phase("4. Song song: Boss phu kiem lint/ffprobe/LUFS/G3 (flash) & Browser kiem Studio (flash)")
    lint_check, studio_check = await parallel(
        ["lint_ffprobe", "studio_preview"],
        lambda task: (
            agent(
                f"""Ban la boss-phu (model flash).
Trong `remotion-reel/`: chay `npm run lint` (`eslint src && tsc`), chay `ffprobe` va do `loudnorm` tren `{out_mp4}`.
Xac nhan: 1080x1920, 30fps, audio aac 48000, am luong dat -16 den -12 LUFS (khong <= -22 LUFS), dung luong khong phinh, <= 4 nhan chu, khong loi G3 (doi dang san pham/dien vien). Tra ve bao cao <= 10 dong.""",
                schema={"type": "string"},
                role="boss-phu (flash)",
                type_name="boss-phu",
                model="flash",
            )
            if task == "lint_ffprobe"
            else agent(
                f"""Mo `http://localhost:3000/{composition_id}` tren trinh duyet, kiem tra frame dau/giua/cuoi + CTA + 0 loi console/overlay.""",
                schema={"type": "string"},
                role="browser (flash)",
                type_name="browser",
                model="flash",
            )
        ),
    )
    log("Boss phu:", lint_check)
    log("Browser Studio:", studio_check)

log("ORCHESTRATOR_DONE", product, version, composition_id, out_mp4)
