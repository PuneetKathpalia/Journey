"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface WorksWheelItem {
  /** Card title. Shown beside the front card and in the index. */
  title: string;
  /** Optional supporting subtitle shown beneath the active front-card title. */
  subtitle?: string;
  /** Optional short tag/number label (e.g. "01"). */
  tag?: string;
  /** Cover art. Any src an <img> takes. */
  image: string;
  /** Descriptive alt text for the cover image. */
  alt?: string;
  /** CSS object-position for image framing. */
  objectPosition?: string;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
}

export interface WorksWheelProps
  extends Omit<React.ComponentPropsWithoutRef<"section">, "children"> {
  items: WorksWheelItem[];
  /** Sits in the middle of the ring. */
  label?: string;
  /** Label on the card's hover affordance. Omit to drop it. */
  action?: string;
  /** Optional callback when the active item index changes. */
  onActiveChange?: (index: number) => void;
}

const CARD_H = 0.33;
const CARD_MAX_W = 0.32;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const TITLE = 0.115;
const INDEX = 0.036;
const CULL = 1.6;

const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Works '26",
  action,
  onActiveChange,
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);

  const turn = React.useRef(0);
  const target = React.useRef(0);
  const drag = React.useRef<number | null>(null);
  const settling = React.useRef(0);

  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });
  const [reduced, setReduced] = React.useState(false);

  const count = items.length;
  const last = Math.max(count - 1, 0);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    onActiveChange?.(active);
  }, [active, onActiveChange]);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1;
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: Math.max(18, cardH * TITLE),
      index: Math.max(12, cardH * INDEX),
    };
  }, [stage, count]);

  React.useEffect(() => {
    if (!stage.h || count === 0) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m
          );
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1";
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);
      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last, reduced]);

  const to = React.useCallback(
    (next: number) => {
      if (count === 0) return;
      target.current = clamp(next, 0, last + 1);
    },
    [count, last]
  );

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el || count === 0) return;
    const onWheel = (event: WheelEvent) => {
      const next = target.current + event.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) {
        event.preventDefault();
      }
      to(next);
      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(() => {
        if (target.current > 0.5 && target.current < 1) {
          to(1);
        } else if (target.current <= 0.5) {
          to(0);
        } else {
          to(Math.round(target.current));
        }
      }, SETTLE);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last, count]);

  if (count === 0) {
    return null;
  }

  const activeItem = items[active];

  const settleDrag = () => {
    drag.current = null;
    if (target.current > 0.5 && target.current < 1) {
      to(1);
    } else if (target.current <= 0.5) {
      to(0);
    } else {
      to(Math.round(target.current));
    }
  };

  return (
    <section
      aria-label={label}
      className={cn(
        "relative h-full min-h-[28rem] w-full overflow-hidden select-none bg-transparent text-foreground",
        className
      )}
      {...props}
    >
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className="focus-visible:outline-foreground absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          drag.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
          drag.current = event.clientY;
        }}
        onPointerUp={settleDrag}
        onPointerCancel={settleDrag}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            to(target.current < 1 ? 1 : Math.round(target.current) + 1);
          } else if (event.key === "ArrowUp") {
            to(Math.round(target.current) - 1);
          } else {
            return;
          }
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {items.map((item, i) => {
            const Tag = (item.href ? "a" : "div") as "a";
            return (
              <Tag
                key={item.title}
                id={`works-wheel-${i}`}
                role="option"
                aria-selected={i === active}
                href={item.href}
                onClick={(e: React.MouseEvent) => {
                  if (!item.href) {
                    e.preventDefault();
                    to(i + 1);
                  }
                }}
                ref={(node: HTMLElement | null) => {
                  cardRefs.current[i] = node;
                }}
                className="group absolute [backface-visibility:hidden]"
                style={{
                  width: metrics.cardW,
                  height: metrics.cardH,
                  marginLeft: -metrics.cardW / 2,
                  marginTop: -metrics.cardH / 2,
                }}
              >
                <span
                  className={cn(
                    "relative block size-full overflow-hidden rounded-xl border bg-neutral-950 transition-[filter,box-shadow,border-color] duration-500",
                    i === active
                      ? "border-white/25 shadow-[0_32px_70px_-16px_rgba(0,0,0,0.75)] brightness-105 contrast-[1.04]"
                      : "border-black/15 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.5)] brightness-[0.82] dark:border-white/10"
                  )}
                >
                  <img
                    src={item.image}
                    alt={item.alt ?? item.title}
                    loading="lazy"
                    draggable={false}
                    style={
                      item.objectPosition
                        ? { objectPosition: item.objectPosition }
                        : undefined
                    }
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/15"
                  />
                  {item.tag && (
                    <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-white/85 backdrop-blur-sm">
                      {item.tag}
                    </span>
                  )}
                  {action && item.href ? (
                    <span className="bg-background/85 text-foreground pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] opacity-0 backdrop-blur-sm transition group-hover:translate-y-0 group-hover:opacity-100">
                      <svg
                        viewBox="0 0 12 12"
                        className="size-2.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 9 9 3M4 3h5v5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {action}
                    </span>
                  ) : null}
                </span>
              </Tag>
            );
          })}
        </div>
      </div>

      {/* Ring center label */}
      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 grid place-items-center text-center font-black tracking-tight"
        style={{ fontSize: metrics.title }}
      >
        {label}
      </div>

      {/* Active front-card title & subtitle */}
      <div
        ref={titleRef}
        className="pointer-events-none absolute top-1/2 left-[4vw] max-w-[26vw] -translate-y-1/2 opacity-0"
      >
        <div
          className="font-black leading-[1.02] tracking-tight text-black dark:text-white"
          style={{ fontSize: metrics.title }}
        >
          {activeItem?.title}
        </div>
        {activeItem?.subtitle && (
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
            {activeItem.subtitle}
          </p>
        )}
      </div>

      {/* Right-side numbered index */}
      <ol
        className="absolute top-[12%] right-[4vw] z-20 text-right leading-[2]"
        style={{ fontSize: metrics.index }}
      >
        {items.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => to(i + 1)}
              className={cn(
                "focus-visible:outline-foreground inline-flex cursor-pointer items-center gap-2 rounded-sm px-1 text-neutral-500 transition-colors outline-none hover:text-black focus-visible:outline-1 dark:text-neutral-500 dark:hover:text-white",
                i === active &&
                  "font-semibold text-black dark:text-white"
              )}
            >
              <span>{item.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default WorksWheel;
