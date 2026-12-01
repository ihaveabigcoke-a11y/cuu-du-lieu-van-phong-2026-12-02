import * as React from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  animate,
  type AnimationPlaybackControls,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev component id: 31523 (wensity/before-after-card)
 * Reads active theme tokens via CSS variables (--lp-stage, --lp-pop, --lp-on-pop, --lp-on-stage).
 */
export interface BeforeAfterCardProps {
  afterSrc: string;
  beforeSrc?: string;
  afterAlt?: string;
  beforeAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  orientation?: "horizontal" | "vertical";
  defaultPosition?: number;
  position?: number;
  onPositionChange?: (position: number) => void;
  showPercent?: boolean;
  autoDemo?: boolean;
  className?: string;
}

const KEY_STEP = 2;
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

export function BeforeAfterCard({
  afterSrc,
  beforeSrc,
  afterAlt = "After",
  beforeAlt = "Before",
  beforeLabel = "Before",
  afterLabel = "After",
  caption,
  orientation = "horizontal",
  defaultPosition = 50,
  position,
  onPositionChange,
  showPercent = true,
  autoDemo = true,
  className,
}: BeforeAfterCardProps) {
  const reduceMotion = useReducedMotion();
  const frameRef = React.useRef<HTMLDivElement>(null);
  const percentRef = React.useRef<HTMLSpanElement>(null);
  const dragging = React.useRef(false);
  const demoRan = React.useRef(false);
  const demoControls = React.useRef<AnimationPlaybackControls | null>(null);

  const isVertical = orientation === "vertical";
  const isControlled = position !== undefined;
  const initial = clamp01((isControlled ? position : defaultPosition) / 100);
  const showBeforeLabel = (beforeLabel ?? "").trim().length > 0;
  const showAfterLabel = (afterLabel ?? "").trim().length > 0;

  const wipe = useMotionValue(initial);
  const [a11yValue, setA11yValue] = React.useState(() => Math.round(initial * 100));
  const [pressed, setPressed] = React.useState(false);

  useMotionValueEvent(wipe, "change", (v) => {
    const pct = Math.round(clamp01(v) * 100);
    if (percentRef.current) percentRef.current.textContent = `${pct}%`;
    if (!dragging.current) setA11yValue(pct);
  });

  React.useEffect(() => {
    if (!isControlled) return;
    wipe.set(clamp01(position / 100));
  }, [isControlled, position, wipe]);

  React.useEffect(() => {
    if (!autoDemo || reduceMotion || isControlled || demoRan.current) return;
    demoRan.current = true;
    const from = clamp01(defaultPosition / 100);
    demoControls.current = animate(wipe, [from, Math.min(1, from + 0.18), from], {
      duration: 1.65,
      times: [0, 0.55, 1],
      ease: EASE_OUT,
      delay: 0.45,
    });
    return () => {
      demoControls.current?.stop();
      demoControls.current = null;
    };
  }, [autoDemo, reduceMotion, isControlled, defaultPosition, wipe]);

  const clipPath = useTransform(wipe, (v) => {
    const t = clamp01(v) * 100;
    return isVertical ? `inset(0 0 ${100 - t}% 0)` : `inset(0 ${100 - t}% 0 0)`;
  });

  const handleLeft = useTransform(wipe, (v) => (isVertical ? "50%" : `${clamp01(v) * 100}%`));
  const handleTop = useTransform(wipe, (v) => (isVertical ? `${clamp01(v) * 100}%` : "50%"));

  const stopDemo = () => {
    if (!demoControls.current) return;
    demoControls.current.stop();
    demoControls.current = null;
  };

  const commit = (next01: number) => {
    const clamped = clamp01(next01);
    const pct = Math.round(clamped * 100);
    if (isControlled) {
      onPositionChange?.(pct);
      return;
    }
    wipe.set(clamped);
    onPositionChange?.(pct);
  };

  const setFromPointer = (clientX: number, clientY: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    commit(isVertical ? (clientY - rect.top) / rect.height : (clientX - rect.left) / rect.width);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    stopDemo();
    dragging.current = true;
    setPressed(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromPointer(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    setFromPointer(e.clientX, e.clientY);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    setPressed(false);
    setA11yValue(Math.round(clamp01(wipe.get()) * 100));
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const current = wipe.get();
    let next: number | null = null;
    const backward = e.key === "ArrowLeft" || e.key === "ArrowUp";
    const forward = e.key === "ArrowRight" || e.key === "ArrowDown";

    if (backward) next = current - KEY_STEP / 100;
    else if (forward) next = current + KEY_STEP / 100;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 1;
    else if (e.key === "PageDown") next = current - 0.1;
    else if (e.key === "PageUp") next = current + 0.1;

    if (next === null) return;
    e.preventDefault();
    stopDemo();
    commit(next);
  };

  const beforeImageSrc = beforeSrc ?? afterSrc;

  return (
    <figure className={cn("w-full", className)}>
      <div
        ref={frameRef}
        role="slider"
        tabIndex={0}
        aria-orientation={orientation}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={a11yValue}
        aria-valuetext={`${a11yValue}% after`}
        aria-label="Compare before and after"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        style={{
          boxShadow: "8px 8px 0px color-mix(in srgb, var(--lp-pop) 26%, transparent)",
        }}
        className={cn(
          "relative isolate aspect-[4/3] w-full overflow-hidden rounded-2xl",
          "bg-[var(--lp-stage-deep)] outline-none ring-1 ring-[var(--lp-pop)]/40",
          "focus-visible:ring-2 focus-visible:ring-[var(--lp-pop)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--lp-stage)]",
          isVertical ? "cursor-ns-resize" : "cursor-ew-resize",
          "touch-none select-none",
        )}
      >
        <div className="absolute inset-0">
          <img
            src={beforeImageSrc}
            alt={beforeAlt}
            draggable={false}
            decoding="async"
            className={cn(
              "h-full w-full object-cover",
              !beforeSrc && "grayscale contrast-[0.9] brightness-[0.92]",
            )}
          />
        </div>

        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <img
            src={afterSrc}
            alt={afterAlt}
            draggable={false}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(15,15,14,0.45)_0%,transparent_34%,transparent_76%,rgba(15,15,14,0.12)_100%)]"
        />

        {showBeforeLabel ? (
          <span
            className={cn(
              "pointer-events-none absolute z-10 rounded-full border border-white/25 bg-[var(--lp-stage)]/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--lp-on-stage)] backdrop-blur-sm",
              isVertical ? "bottom-3.5 left-3.5" : "bottom-3.5 right-3.5",
            )}
          >
            {beforeLabel}
          </span>
        ) : null}

        {showAfterLabel ? (
          <span
            className={cn(
              "pointer-events-none absolute z-10 rounded-full border border-[var(--lp-on-pop)] bg-[var(--lp-pop)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--lp-on-pop)]",
              isVertical ? "left-3.5 top-3.5" : "bottom-3.5 left-3.5",
            )}
          >
            {afterLabel}
          </span>
        ) : null}

        {isVertical ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 z-20 h-0.5 bg-[var(--lp-pop)] shadow-[0_0_12px_rgba(0,0,0,0.45)]"
            style={{ top: handleTop, y: "-50%" }}
          />
        ) : (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[var(--lp-pop)] shadow-[0_0_12px_rgba(0,0,0,0.45)]"
            style={{ left: handleLeft, x: "-50%" }}
          />
        )}

        <motion.div
          className="pointer-events-none absolute z-30"
          style={{ left: handleLeft, top: handleTop, x: "-50%", y: "-50%" }}
        >
          <motion.div
            animate={{ scale: pressed ? 0.92 : 1 }}
            transition={{ duration: 0.12, ease: EASE_OUT }}
            className={cn(
              "relative flex size-10 items-center justify-center rounded-full",
              "border-2 border-[var(--lp-on-pop)] bg-[var(--lp-pop)] text-[var(--lp-on-pop)]",
              "shadow-[0_4px_14px_rgba(0,0,0,0.4)]",
            )}
          >
            <HandleChevrons vertical={isVertical} />
            {showPercent ? (
              <span
                ref={percentRef}
                className={cn(
                  "absolute rounded-md border border-white/20 bg-[var(--lp-stage)]/90 px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[var(--lp-pop)]",
                  isVertical
                    ? "left-1/2 top-[calc(100%+8px)] -translate-x-1/2"
                    : "left-[calc(100%+8px)] top-1/2 -translate-y-1/2",
                )}
              >
                {a11yValue}%
              </span>
            ) : null}
          </motion.div>
        </motion.div>
      </div>

      {caption ? (
        <figcaption className="mt-3 px-1 text-center font-mono text-xs leading-relaxed text-[var(--lp-on-stage-muted)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function HandleChevrons({ vertical }: { vertical: boolean }) {
  return (
    <svg
      width={vertical ? 12 : 16}
      height={vertical ? 16 : 12}
      viewBox={vertical ? "0 0 12 16" : "0 0 16 12"}
      fill="none"
      aria-hidden
    >
      {vertical ? (
        <>
          <path d="M6 1.25L10.25 5.75H1.75L6 1.25Z" fill="currentColor" />
          <path d="M6 14.75L1.75 10.25H10.25L6 14.75Z" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M1.25 6L5.75 1.75V10.25L1.25 6Z" fill="currentColor" />
          <path d="M14.75 6L10.25 1.75V10.25L14.75 6Z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
