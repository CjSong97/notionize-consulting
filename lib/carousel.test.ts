import { describe, expect, it } from "vitest";
import { carouselReducer, isPaused } from "@/lib/carousel";
import type { CarouselState } from "@/lib/carousel";

const LENGTH = 5;

const reasons = ["hover", "focus", "hidden", "user", "reducedMotion"] as const;

function makeState(index = 0, paused: Partial<CarouselState["paused"]> = {}): CarouselState {
  return {
    index,
    paused: {
      hover: false,
      focus: false,
      hidden: false,
      user: false,
      reducedMotion: false,
      ...paused,
    },
  };
}

describe("carouselReducer", () => {
  it("next advances by one", () => {
    expect(carouselReducer(makeState(1), { type: "next" }, LENGTH).index).toBe(2);
  });

  it("next from the last index wraps to 0", () => {
    expect(carouselReducer(makeState(LENGTH - 1), { type: "next" }, LENGTH).index).toBe(0);
  });

  it("prev from 0 wraps to length - 1", () => {
    expect(carouselReducer(makeState(0), { type: "prev" }, LENGTH).index).toBe(LENGTH - 1);
  });

  it("goto moves to an in-range index", () => {
    expect(carouselReducer(makeState(0), { type: "goto", index: 3 }, LENGTH).index).toBe(3);
  });

  it("goto clamps an index above the range to length - 1", () => {
    expect(carouselReducer(makeState(0), { type: "goto", index: 99 }, LENGTH).index).toBe(
      LENGTH - 1,
    );
  });

  it("goto clamps a negative index to 0", () => {
    expect(carouselReducer(makeState(2), { type: "goto", index: -4 }, LENGTH).index).toBe(0);
  });

  it("tick advances when not paused", () => {
    expect(carouselReducer(makeState(2), { type: "tick" }, LENGTH).index).toBe(3);
  });

  it("tick wraps from the last index when not paused", () => {
    expect(carouselReducer(makeState(LENGTH - 1), { type: "tick" }, LENGTH).index).toBe(0);
  });

  it.each(reasons)("tick does not advance while paused for %s", (reason) => {
    const state = makeState(2, { [reason]: true });
    expect(carouselReducer(state, { type: "tick" }, LENGTH).index).toBe(2);
  });

  it("manual next still works while paused", () => {
    const state = makeState(2, { user: true });
    expect(carouselReducer(state, { type: "next" }, LENGTH).index).toBe(3);
  });

  it("pause sets and clears a single reason", () => {
    const paused = carouselReducer(makeState(0), { type: "pause", reason: "hover", value: true }, LENGTH);
    expect(paused.paused.hover).toBe(true);
    expect(paused.paused.focus).toBe(false);
    const resumed = carouselReducer(paused, { type: "pause", reason: "hover", value: false }, LENGTH);
    expect(resumed.paused.hover).toBe(false);
  });
});

describe("carouselReducer: explicit play", () => {
  it("pressing Play clears a lingering focus pause so the carousel resumes", () => {
    const state = makeState(1, { user: true, focus: true });
    const next = carouselReducer(state, { type: "pause", reason: "user", value: false }, LENGTH);
    expect(next.paused.user).toBe(false);
    expect(next.paused.focus).toBe(false);
    expect(isPaused(next)).toBe(false);
    expect(carouselReducer(next, { type: "tick" }, LENGTH).index).toBe(2);
  });

  it("pressing Play does not override hover, hidden or reduced motion", () => {
    for (const reason of ["hover", "hidden", "reducedMotion"] as const) {
      const state = makeState(1, { user: true, [reason]: true });
      const next = carouselReducer(state, { type: "pause", reason: "user", value: false }, LENGTH);
      expect(next.paused[reason]).toBe(true);
      expect(isPaused(next)).toBe(true);
    }
  });

  it("pressing Play with only focus set (user already false) still clears focus", () => {
    const state = makeState(0, { focus: true });
    const next = carouselReducer(state, { type: "pause", reason: "user", value: false }, LENGTH);
    expect(isPaused(next)).toBe(false);
  });
});

describe("isPaused", () => {
  it("is false when every reason is false", () => {
    expect(isPaused(makeState())).toBe(false);
  });

  it.each(reasons)("is true when only %s is true", (reason) => {
    expect(isPaused(makeState(0, { [reason]: true }))).toBe(true);
  });
});
