"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useReducer,
  useRef,
  useSyncExternalStore,
} from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import type { PanInfo } from "framer-motion";
import {
  CalendarDays,
  Database,
  Kanban,
  Pause,
  Play,
  SearchCheck,
  Workflow,
} from "lucide-react";
import { accentStyles } from "@/lib/accents";
import { carouselReducer, initialCarouselState, isPaused } from "@/lib/carousel";
import type { CarouselAction, CarouselState } from "@/lib/carousel";
import { duration, ease } from "@/lib/motion";
import { showcaseSlides } from "@/lib/showcase";
import type { ShowcaseSlide } from "@/lib/showcase";
import { BrowserFrame } from "./BrowserFrame";
import { MockAudit, MockCalendar, MockDatabase, MockFlow, MockKanban } from "./mocks";

const INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 60;
const MAX_TILT_DEG = 6;

const mocks = {
  database: MockDatabase,
  kanban: MockKanban,
  calendar: MockCalendar,
  audit: MockAudit,
  flow: MockFlow,
} as const;

const mockIcons = {
  database: Database,
  kanban: Kanban,
  calendar: CalendarDays,
  audit: SearchCheck,
  flow: Workflow,
} as const;

// Literal class strings so Tailwind can see them.
const glowTint: Record<ShowcaseSlide["accent"], string> = {
  templates: "bg-templates/35",
  audits: "bg-audits/35",
  automation: "bg-automation/35",
};

/* Tilt only on a fine pointer with motion allowed. useSyncExternalStore uses
   the server snapshot (false) during hydration, so markup never mismatches. */
const TILT_QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";
function subscribeTilt(onChange: () => void) {
  const mq = window.matchMedia(TILT_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getTilt = () => window.matchMedia(TILT_QUERY).matches;
const getTiltServer = () => false;

function reducer(state: CarouselState, action: CarouselAction) {
  return carouselReducer(state, action, showcaseSlides.length);
}

export default function ShowcaseCarousel() {
  const [state, dispatch] = useReducer(reducer, initialCarouselState);
  const paused = isPaused(state);
  const slide = showcaseSlides[state.index];
  const count = showcaseSlides.length;
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  /* ---- Auto-advance: a 5 s timer that dispatches `tick`. It keeps the time
     already elapsed when paused, so it stays in step with the CSS progress
     bar (which freezes via animation-play-state) instead of restarting. */
  const remaining = useRef(INTERVAL_MS);
  useEffect(() => {
    remaining.current = INTERVAL_MS;
  }, [state.index]);
  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const id = window.setTimeout(() => dispatch({ type: "tick" }), remaining.current);
    return () => {
      window.clearTimeout(id);
      remaining.current = Math.max(0, remaining.current - (performance.now() - startedAt));
    };
  }, [state.index, paused]);

  /* ---- Pause sources that live outside React. */
  useEffect(() => {
    const onVisibility = () =>
      dispatch({ type: "pause", reason: "hidden", value: document.visibilityState === "hidden" });
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => dispatch({ type: "pause", reason: "reducedMotion", value: mq.matches });
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* ---- Tilt toward the cursor. */
  const canTilt = useSyncExternalStore(subscribeTilt, getTilt, getTiltServer);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18, mass: 0.6 };
  const rotateX = useSpring(tiltX, spring);
  const rotateY = useSpring(tiltY, spring);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const clamp = (v: number) => Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, v));
    tiltY.set(clamp(px * MAX_TILT_DEG * 2));
    tiltX.set(clamp(-py * MAX_TILT_DEG * 2));
  };

  const resetTilt = useCallback(() => {
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  /* ---- Interaction handlers. */
  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") dispatch({ type: "pause", reason: "hover", value: true });
  };
  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") dispatch({ type: "pause", reason: "hover", value: false });
    resetTilt();
  };
  // Only keyboard focus pauses. Mouse-click focus (tabs, Play/Pause) must not
  // leave the carousel stuck after the pointer leaves; hover covers mouse users.
  const isKeyboardFocus = (el: EventTarget) => {
    try {
      return el instanceof Element && el.matches(":focus-visible");
    } catch {
      return false;
    }
  };
  const handleFocus = (event: FocusEvent<HTMLDivElement>) =>
    dispatch({ type: "pause", reason: "focus", value: isKeyboardFocus(event.target) });
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      dispatch({ type: "pause", reason: "focus", value: false });
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    // Arrow keys after a mouse click make the focus keyboard-driven.
    dispatch({ type: "pause", reason: "focus", value: true });
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = (state.index + delta + count) % count;
    dispatch({ type: delta === 1 ? "next" : "prev" });
    // Roving focus when the user is on the tablist.
    if ((event.target as HTMLElement).getAttribute("role") === "tab") {
      tabRefs.current[next]?.focus();
    }
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_THRESHOLD_PX) dispatch({ type: "next" });
    else if (info.offset.x >= SWIPE_THRESHOLD_PX) dispatch({ type: "prev" });
  };

  const Mock = mocks[slide.mock];
  const KindIcon = mockIcons[slide.mock];
  const accent = accentStyles[slide.accent];
  const slideId = (i: number) => `${baseId}-slide-${i}`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Notionize showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      className="relative mx-auto w-full max-w-xl rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-navy-deep lg:max-w-none"
    >
      {/* Ambient accent glow, re-tinted per slide. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-6 -inset-y-10 rounded-[3rem] opacity-70 blur-3xl transition-colors duration-700 motion-reduce:transition-none ${glowTint[slide.accent]}`}
      />

      <div className="relative [perspective:1400px]">
        <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
          <BrowserFrame url={`notion.so/nconsulting/${slide.id}`}>
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              dragSnapToOrigin
              onDragEnd={handleDragEnd}
              className="h-[25.5rem] cursor-grab touch-pan-y active:cursor-grabbing sm:h-[24rem]"
            >
              <div
                aria-live={paused ? "polite" : "off"}
                aria-atomic="false"
                className="h-full"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={slide.id}
                    id={slideId(state.index)}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${state.index + 1} of ${count}: ${slide.title}`}
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                    transition={{ duration: duration.base, ease: ease.out }}
                    className="flex h-full flex-col gap-3.5 p-4 sm:p-5"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${accent.softBg} ${accent.border} ${accent.text}`}
                          >
                            <KindIcon aria-hidden="true" className="h-4 w-4" />
                          </span>
                          <span
                            className={`hidden font-mono text-[10px] font-medium uppercase tracking-widest sm:inline ${accent.text}`}
                          >
                            {slide.kind === "template" ? "Template" : "Service"}
                          </span>
                          {slide.price && (
                            <span className="whitespace-nowrap rounded-full border border-line bg-surface-raised px-2 py-0.5 font-mono text-[10px] text-ink">
                              {slide.price}
                            </span>
                          )}
                        </div>
                        <Link
                          href={slide.cta.href}
                          draggable={false}
                          {...(slide.cta.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : null)}
                          className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[background-color,translate] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${accent.softBg} ${accent.border} ${accent.text}`}
                        >
                          {slide.cta.label}
                          {slide.cta.external && (
                            <span className="sr-only"> (opens in a new tab)</span>
                          )}
                        </Link>
                      </div>
                      <p className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                        {slide.title}
                      </p>
                      <p className="mt-1 line-clamp-2 max-w-lg text-[13px] leading-snug text-ink-muted">
                        {slide.subtitle}
                      </p>
                    </div>
                    <div className="min-h-0 flex-1">
                      <Mock accent={slide.accent} />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </BrowserFrame>
        </motion.div>
      </div>

      {/* Controls: tabs with progress, plus pause/play. */}
      <div className="relative mt-5 flex items-center gap-3">
        <div role="tablist" aria-label="Choose a showcase slide" className="grid flex-1 grid-cols-5 gap-2">
          {showcaseSlides.map((s, i) => {
            const selected = i === state.index;
            const tone = accentStyles[s.accent];
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={selected ? slideId(i) : undefined}
                tabIndex={selected ? 0 : -1}
                onClick={() => dispatch({ type: "goto", index: i })}
                className="group min-w-0 rounded-md pb-1 pt-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-line">
                  {selected && (
                    <span
                      key={state.index}
                      className={`animate-showcase-progress absolute inset-0 origin-left rounded-full ${tone.bg}`}
                      style={{ animationPlayState: paused ? "paused" : "running" }}
                    />
                  )}
                </span>
                <span
                  className={`mt-2 flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors duration-200 ${
                    selected ? "text-ink" : "text-ink-muted group-hover:text-ink"
                  }`}
                >
                  {/* Accessible name starts with the visible text (WCAG 2.5.3):
                      "01 Template: Startup Operations Hub". */}
                  <span className={selected ? tone.text : undefined}>0{i + 1}</span>{" "}
                  <span className="hidden truncate sm:inline">
                    {s.kind === "template" ? "Template" : "Service"}
                  </span>
                  <span className="sr-only">: {s.title}</span>
                </span>
              </button>
            );
          })}
        </div>
        {!state.paused.reducedMotion && (
          <button
            type="button"
            onClick={() => dispatch({ type: "pause", reason: "user", value: !state.paused.user })}
            aria-label={state.paused.user ? "Play slideshow" : "Pause slideshow"}
            className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-focus"
          >
            {state.paused.user ? (
              <Play aria-hidden="true" className="h-3.5 w-3.5" />
            ) : (
              <Pause aria-hidden="true" className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
