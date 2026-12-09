export type CarouselState = {
  index: number;
  paused: {
    hover: boolean;
    focus: boolean;
    hidden: boolean;
    user: boolean;
    reducedMotion: boolean;
  };
};

export type CarouselAction =
  | { type: "next" }
  | { type: "prev" }
  | { type: "goto"; index: number }
  | { type: "tick" }
  | { type: "pause"; reason: keyof CarouselState["paused"]; value: boolean };

export const initialCarouselState: CarouselState = {
  index: 0,
  paused: { hover: false, focus: false, hidden: false, user: false, reducedMotion: false },
};

export function isPaused(state: CarouselState): boolean {
  return Object.values(state.paused).some(Boolean);
}

function withIndex(state: CarouselState, index: number): CarouselState {
  return index === state.index ? state : { ...state, index };
}

export function carouselReducer(
  state: CarouselState,
  action: CarouselAction,
  length: number,
): CarouselState {
  if (length <= 0) return state;

  switch (action.type) {
    case "next":
      return withIndex(state, (state.index + 1) % length);
    case "prev":
      return withIndex(state, (state.index - 1 + length) % length);
    case "goto": {
      const target = Number.isFinite(action.index) ? Math.trunc(action.index) : 0;
      return withIndex(state, Math.min(Math.max(target, 0), length - 1));
    }
    case "tick":
      return isPaused(state) ? state : withIndex(state, (state.index + 1) % length);
    case "pause": {
      // Pressing Play is explicit intent: it also clears a lingering focus
      // pause. Hover, hidden and reduced motion still apply.
      const clearsFocus = action.reason === "user" && !action.value && state.paused.focus;
      if (state.paused[action.reason] === action.value && !clearsFocus) return state;
      return {
        ...state,
        paused: {
          ...state.paused,
          [action.reason]: action.value,
          ...(clearsFocus ? { focus: false } : null),
        },
      };
    }
  }
}
