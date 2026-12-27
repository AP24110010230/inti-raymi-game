export const LEVELS = [
  {
    name: "Courtyard of the Dawn",
    timeLimit: 65,
    hint: "Tilt the center bronze mirror to a 45° diagonal so the horizontal sunbeam reflects straight upward into the brazier.",
    sun: { x: 80, y: 280, angle: 0 },
    mirrors: [
      { x: 450, y: 280, length: 96, angle: 0.4 }
    ],
    prisms: [],
    hazards: [],
    movingWalls: [],
    walls: [
      { x1: 300, y1: 110, x2: 300, y2: 220 },
      { x1: 620, y1: 330, x2: 620, y2: 470 }
    ],
    braziers: [
      { x: 450, y: 105, radius: 24, lit: false }
    ]
  },
  {
    name: "Temple of the Condor",
    timeLimit: 70,
    hint: "Bounce the top beam straight down through the gap in the stone wall to light the middle brazier, then use the bottom mirror to send it right.",
    sun: { x: 80, y: 140, angle: 0 },
    mirrors: [
      { x: 420, y: 140, length: 92, angle: 0.2 },
      { x: 420, y: 440, length: 92, angle: -0.3 }
    ],
    prisms: [],
    hazards: [],
    movingWalls: [],
    walls: [
      { x1: 230, y1: 230, x2: 355, y2: 230 },
      { x1: 485, y1: 230, x2: 680, y2: 230 }
    ],
    braziers: [
      { x: 420, y: 295, radius: 22, lit: false },
      { x: 780, y: 440, radius: 23, lit: false }
    ]
  },
  {
    name: "Prism of Qorikancha",
    timeLimit: 75,
    hint: "The crystal prism splits the sunbeam toward both mirrors. Angle the top mirror right-downward and the bottom mirror right-upward past the stone pillar.",
    sun: { x: 80, y: 280, angle: 0 },
    mirrors: [
      { x: 500, y: 100, length: 92, angle: 0.1 },
      { x: 500, y: 460, length: 92, angle: -0.1 }
    ],
    prisms: [
      { x: 320, y: 280, radius: 22, splitAngle: Math.PI / 4, active: false }
    ],
    hazards: [],
    movingWalls: [],
    walls: [
      { x1: 580, y1: 195, x2: 580, y2: 365 }
    ],
    braziers: [
      { x: 780, y: 135, radius: 22, lit: false },
      { x: 780, y: 425, radius: 22, lit: false }
    ]
  },
  {
    name: "Terraces of the Sacred Valley",
    timeLimit: 80,
    hint: "Aim the bottom-left mirror straight up into the prism. The locked silver mirror at the top bounces the right split through the sliding gate to your lower-right mirror.",
    sun: { x: 70, y: 460, angle: 0 },
    mirrors: [
      { x: 260, y: 460, length: 90, angle: 0.2 },
      { x: 400, y: 100, length: 92, angle: 0, locked: true },
      { x: 680, y: 380, length: 90, angle: -0.2 }
    ],
    prisms: [
      { x: 260, y: 240, radius: 22, splitAngle: Math.PI / 4, active: false }
    ],
    hazards: [
      { x: 510, y: 390, radius: 18, hit: false }
    ],
    movingWalls: [
      { x1: 610, y1: 270, x2: 610, y2: 345, dx: 0, dy: 85, speed: 0.9, phase: 0 }
    ],
    walls: [
      { x1: 370, y1: 280, x2: 370, y2: 490 }
    ],
    braziers: [
      { x: 140, y: 120, radius: 22, lit: false },
      { x: 540, y: 240, radius: 22, lit: false },
      { x: 820, y: 380, radius: 22, lit: false }
    ]
  },
  {
    name: "Grand Altar of Inti",
    timeLimit: 85,
    hint: "Upper path: reflect straight right into the locked top-right mirror. Lower path: fire straight right through the sliding gate into the second prism, then use the bottom-right mirror for the final brazier.",
    sun: { x: 70, y: 280, angle: 0 },
    mirrors: [
      { x: 380, y: 120, length: 88, angle: 0.1 },
      { x: 780, y: 120, length: 90, angle: Math.PI / 4, locked: true },
      { x: 380, y: 440, length: 88, angle: -0.1 },
      { x: 660, y: 520, length: 88, angle: 0.3 }
    ],
    prisms: [
      { x: 220, y: 280, radius: 22, splitAngle: Math.PI / 4, active: false },
      { x: 580, y: 440, radius: 22, splitAngle: Math.PI / 4, active: false }
    ],
    hazards: [
      { x: 580, y: 220, radius: 18, hit: false }
    ],
    movingWalls: [
      { x1: 480, y1: 405, x2: 480, y2: 475, dx: 0, dy: 85, speed: 0.95, phase: 0 }
    ],
    walls: [
      { x1: 460, y1: 195, x2: 460, y2: 330 },
      { x1: 660, y1: 195, x2: 660, y2: 270 }
    ],
    braziers: [
      { x: 580, y: 120, radius: 21, lit: false },
      { x: 780, y: 245, radius: 21, lit: false },
      { x: 680, y: 340, radius: 21, lit: false },
      { x: 820, y: 500, radius: 21, lit: false }
    ]
  },
  {
    name: "Labyrinth of Obsidian",
    timeLimit: 85,
    hint: "Aim the top-left mirror straight down between the obsidian orbs into the locked silver mirror. It fires right into the prism—align both right mirrors to light the last two braziers.",
    sun: { x: 70, y: 100, angle: 0 },
    mirrors: [
      { x: 260, y: 100, length: 88, angle: 0.2 },
      { x: 260, y: 440, length: 90, angle: Math.PI / 4, locked: true },
      { x: 760, y: 220, length: 88, angle: 0.1 },
      { x: 620, y: 520, length: 88, angle: -0.3 }
    ],
    prisms: [
      { x: 540, y: 440, radius: 22, splitAngle: Math.PI / 4, active: false }
    ],
    hazards: [
      { x: 190, y: 270, radius: 18, hit: false },
      { x: 330, y: 270, radius: 18, hit: false },
      { x: 650, y: 265, radius: 18, hit: false }
    ],
    movingWalls: [],
    walls: [
      { x1: 380, y1: 45, x2: 380, y2: 350 }
    ],
    braziers: [
      { x: 410, y: 440, radius: 21, lit: false },
      { x: 540, y: 120, radius: 21, lit: false },
      { x: 820, y: 465, radius: 21, lit: false }
    ]
  },
  {
    name: "Gates of Sacsayhuamán",
    timeLimit: 90,
    hint: "Both sliding stone gates open together. Aim the top mirror straight right into the locked silver mirror, and bounce the lower mirror up-left into the center-right brazier.",
    sun: { x: 70, y: 280, angle: 0 },
    mirrors: [
      { x: 480, y: 120, length: 88, angle: 0.1 },
      { x: 760, y: 120, length: 90, angle: Math.PI / 4, locked: true },
      { x: 480, y: 440, length: 88, angle: -0.1 },
      { x: 810, y: 440, length: 88, angle: 0.4 }
    ],
    prisms: [
      { x: 320, y: 280, radius: 22, splitAngle: Math.PI / 4, active: false }
    ],
    hazards: [
      { x: 620, y: 205, radius: 18, hit: false },
      { x: 650, y: 515, radius: 18, hit: false }
    ],
    movingWalls: [
      { x1: 200, y1: 245, x2: 200, y2: 315, dx: 0, dy: 95, speed: 1.0, phase: 0 },
      { x1: 725, y1: 205, x2: 795, y2: 205, dx: 90, dy: 0, speed: 1.0, phase: 0 }
    ],
    walls: [
      { x1: 390, y1: 280, x2: 550, y2: 280 }
    ],
    braziers: [
      { x: 620, y: 120, radius: 21, lit: false },
      { x: 760, y: 280, radius: 21, lit: false },
      { x: 650, y: 440, radius: 21, lit: false },
      { x: 635, y: 315, radius: 21, lit: false }
    ]
  },
  {
    name: "Eclipse of the Sun God",
    timeLimit: 95,
    hint: "Align both left mirrors straight right into the upper and lower 30° prisms. Bounce the upper-right mirror into the center brazier; the locked bottom mirror catches the final split automatically.",
    sun: { x: 60, y: 280, angle: 0 },
    mirrors: [
      { x: 340, y: 120, length: 86, angle: 0.2 },
      { x: 755, y: 220, length: 86, angle: -0.2 },
      { x: 340, y: 440, length: 86, angle: -0.2 },
      { x: 695, y: 505, length: 90, angle: 0, locked: true }
    ],
    prisms: [
      { x: 180, y: 280, radius: 22, splitAngle: Math.PI / 4, active: false },
      { x: 580, y: 120, radius: 21, splitAngle: Math.PI / 6, active: false },
      { x: 580, y: 440, radius: 21, splitAngle: Math.PI / 6, active: false }
    ],
    hazards: [
      { x: 465, y: 280, radius: 18, hit: false },
      { x: 665, y: 312, radius: 18, hit: false }
    ],
    movingWalls: [
      { x1: 460, y1: 405, x2: 460, y2: 475, dx: 0, dy: 82, speed: 1.05, phase: 0 }
    ],
    walls: [
      { x1: 390, y1: 215, x2: 390, y2: 345 }
    ],
    braziers: [
      { x: 470, y: 120, radius: 21, lit: false },
      { x: 700, y: 52, radius: 21, lit: false },
      { x: 580, y: 280, radius: 21, lit: false },
      { x: 740, y: 348, radius: 21, lit: false },
      { x: 820, y: 433, radius: 21, lit: false }
    ]
  }
];
