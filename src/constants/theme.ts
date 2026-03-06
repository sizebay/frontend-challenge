/**
 * Theme constants - Colors, sizes, and other magic values used across the application
 */

// Colors
export const COLORS = {
  // Primary colors
  primary: "#4DA6B3",
  success: "#5DE290",
  danger: "#E34F4F",

  // Neutral colors
  white: "#FFFFFF",
  gray50: "#F7F7F7",
  gray100: "#E4E4E4",
  gray200: "#DBDBDB",
  gray300: "#848484",
  gray400: "#555555",

  // Background
  background: "#555555",

  // Confetti colors
  confetti: {
    green: "#5DE290",
    cyan: "#4DA6B3",
    red: "#E34F4F",
    yellow: "#FFD700",
    pink: "#FF69B4",
    purple: "#9B59B6",
    blue: "#3498DB",
  },
} as const;

// Layout dimensions
export const DIMENSIONS = {
  // Mobile dimensions
  mobile: {
    modal: {
      width: 341,
      height: 780,
      padding: { x: 16, y: 24 },
    },
    container: {
      width: 309,
    },
    header: {
      height: 79,
    },
    input: {
      height: 48,
    },
    filterBar: {
      width: 311,
      height: 91,
      searchHeight: 48,
    },
    button: {
      height: 32,
      done: { width: 64 },
      pending: { width: 83 },
      action: { width: 44 },
    },
    taskList: {
      maxHeight: 272,
    },
  },

  // Desktop dimensions (md: breakpoint)
  desktop: {
    modal: {
      width: 800,
      height: 650,
      padding: { x: 40, y: 32 },
    },
    container: {
      width: 680,
    },
    header: {
      height: 79,
    },
    input: {
      height: 40,
    },
    filterBar: {
      height: 40,
      searchWidth: 450,
      searchHeight: 40,
    },
    button: {
      height: 33,
      done: { width: 64 },
      pending: { width: 83 },
      action: { width: 44 },
    },
    taskList: {
      maxHeight: 208,
    },
  },

  // Shared dimensions
  progressBar: {
    height: 24,
  },
  taskItem: {
    height: 48,
  },
  tooltip: {
    width: 86,
    height: 50,
  },
  scrollbar: {
    width: 8,
    thumbBorderRadius: 9,
  },
} as const;

// Border radius
export const BORDER_RADIUS = {
  small: 4,
  medium: 17,
  large: 20,
} as const;

// Font sizes and line heights
export const TYPOGRAPHY = {
  // Header
  headerDay: {
    size: 60,
    lineHeight: 79,
    weight: 500,
  },
  headerMonth: {
    size: 24,
    lineHeight: 32,
    weight: 400,
  },
  headerYear: {
    size: 24,
    lineHeight: 32,
    weight: 300,
  },
  headerWeekday: {
    size: 24,
    lineHeight: 32,
    weight: 400,
  },

  // Body text
  body: {
    size: 14,
    lineHeight: 19,
    weight: 400,
  },
} as const;

// Animation durations
export const ANIMATION = {
  confetti: {
    duration: 2800, // ms
    pieceDurationMin: 1.5, // seconds
    pieceDurationMax: 2.5, // seconds
    delayMax: 0.3, // seconds
    pieceCount: 40,
  },
  transition: {
    default: 200, // ms
  },
} as const;
