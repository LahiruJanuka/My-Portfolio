/**
 * Section poses for the instrument.
 * x / y: world offset of the whole instrument (desktop only)
 * scale: overall scale
 * spread: ring separation
 * core: core brightness scale
 * tilts: target Euler rotation for each of the five rings
 */
export const poses = {
  overture: {
    x: 2.35,
    y: 0,
    scale: 1,
    spread: 1,
    core: 0.85,
    tilts: [
      [0.42, 0.2, 0.08],
      [1.12, -0.22, 0.32],
      [0.2, 0.9, -0.18],
      [1.38, 0.32, 0.58],
      [0.7, 0.42, 1.08],
    ],
  },
  about: {
    x: 2.3,
    y: 0.1,
    scale: 0.98,
    spread: 1.14,
    core: 1.2,
    tilts: [
      [0.9, 0.3, -0.2],
      [0.35, 0.9, 0.5],
      [1.25, -0.3, 0.2],
      [0.15, 0.6, 0.9],
      [1.5, 0.2, -0.4],
    ],
  },
  practice: {
    x: 0.4,
    y: 0,
    scale: 0.94,
    spread: 1.02,
    core: 0.9,
    tilts: [
      [1.2, 0.1, 0],
      [0.5, 1.1, 0.3],
      [1.5, -0.3, 0.2],
      [0.7, 0.5, 0.8],
      [0.1, 1.4, 0.5],
    ],
  },
  projects: {
    x: 2.45,
    y: 0,
    scale: 1.02,
    spread: 1.22,
    core: 0.95,
    tilts: [
      [0.3, -0.4, 0.2],
      [1.35, 0.2, -0.1],
      [0.85, 0.6, 0.4],
      [0.2, 1.2, -0.3],
      [1.1, 0.3, 0.9],
    ],
  },
  experience: {
    x: 2.35,
    y: 0,
    scale: 0.9,
    spread: 0.96,
    core: 0.8,
    tilts: [
      [1.57, 0, 0],
      [0.1, 1.57, 0.3],
      [1.2, 0.8, 0.5],
      [0.9, 0.2, 1.4],
      [1.57, 0.4, 0.6],
    ],
  },
  testimonials: {
    x: 2.35,
    y: 0.1,
    scale: 0.95,
    spread: 1.1,
    core: 1,
    tilts: [
      [0.6, 0.5, -0.2],
      [1.2, -0.5, 0.4],
      [0.3, 1.1, 0.1],
      [1.45, 0.1, 0.8],
      [0.8, 0.9, 0.2],
    ],
  },
  contact: {
    x: 0,
    y: 0,
    scale: 1.16,
    spread: 0.8,
    core: 1.7,
    tilts: [
      [0.02, 0.02, 0],
      [0.03, 0.02, 0.01],
      [0.02, 0.03, 0],
      [0.03, 0.02, 0],
      [0.02, 0.02, 0.01],
    ],
  },
};
