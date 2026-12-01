// Sunnybrook Garden — shared constants.
// One place for every number the game balances on: the plot grid, the
// seasons, the water tank, and the prices the shop charges.

export const PLOT_COLS = 4;
export const PLOT_ROWS = 3;
export const PLOT_COUNT = PLOT_COLS * PLOT_ROWS;

// A year is four seasons of eight days. Day numbers run 1..32.
export const SEASONS = [
  { name: 'Spring', days: 8, sky: ['#bfe8ff', '#e8f7d9'], grass: '#79c25f', accent: '#ff9ebb' },
  { name: 'Summer', days: 8, sky: ['#8fd4ff', '#fff3b0'], grass: '#5fb84a', accent: '#ffd60a' },
  { name: 'Autumn', days: 8, sky: ['#ffd9a0', '#ffe9c9'], grass: '#a8a04a', accent: '#f4842b' },
  { name: 'Winter', days: 8, sky: ['#dfe9f5', '#f4f7fb'], grass: '#9db98a', accent: '#a8d8ea' },
];
export const DAYS_PER_SEASON = 8;
export const YEAR_DAYS = SEASONS.length * DAYS_PER_SEASON;

export const WATER_MAX = 10;
export const START_COINS = 12;

// Dry two days in a row and a crop withers.
export const WITHER_DRY_DAYS = 2;

// A watered crop grows one stage a day, two in its favourite season.
export const FAVOURITE_BONUS = 2;
export const NORMAL_GROWTH = 1;

// Chance a new day brings rain, which waters every plot for free.
export const RAIN_CHANCE = 0.25;

// Starting seed packets.
export const START_SEEDS = { lettuce: 4, carrot: 3, tomato: 2, sunflower: 2, pumpkin: 1 };

export const TOOL_HAND = 'hand';
export const TOOL_CAN = 'can';

// Hotkeys: 1 hand, 2 can, 3..7 the seeds in crop order.
export const TOOL_ORDER = [TOOL_HAND, TOOL_CAN, 'lettuce', 'carrot', 'tomato', 'sunflower', 'pumpkin'];
