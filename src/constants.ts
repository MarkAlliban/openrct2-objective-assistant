enum COLOURS {
  black = 0,
  grey = 1,
  white = 2,
  darkPurple = 3,
  lightPurple = 4,
  brightpurple = 5,
  darkBlue = 6,
  LightBlue = 7,
  icyBlue = 8,
  darkWater = 9,
  lightWater = 10,
  saturatedGreen = 11,
  darkGreen = 12,
  mossGreen = 13,
  brightGreen = 14,
  oliveGreen = 15,
  darkOliveGreen = 16,
  brightYellow = 17,
  yellow = 18,
  darkYellow = 19,
  lightOrange = 20,
  darkOrange = 21,
  lightBrown = 22,
  saturatedBrown = 23,
  darkBrown = 24,
  salmonPink = 25,
  bordeauxRed = 26,
  saturatedRed = 27,
  brightRed = 28,
  darkPink = 29,
  brightPink = 30,
  lightPink = 31,
  armyGreen = 32,
  honeydew = 33,
  tan = 34,
  maroon = 35,
  coralPink = 36,
  forestGreen = 37,
  chartreuse = 38,
  hunterGreen = 39,
  celadon = 40,
  limeGreen = 41,
  sepia = 42,
  peach = 43,
  periwinkle = 44,
  viridian = 45,
  seaformGreen = 46,
  violet = 47,
  lavender = 48,
  pastelOrange = 49,
  deepWater = 50,
  pastelPink = 51,
  umber = 52,
  beige = 53,
  invisible = 54,
  void = 55,
  gold = 56,
  amber = 57,
  amethyst = 58,
  asparagus = 59,
  brown = 60,
  burntPink = 61,
  cactus = 62,
  caramel = 63,
  copper = 64,
  crimson = 65,
  darkerWater = 66,
  emerald = 67,
  indigo = 68,
  pesto = 69,
  pineGreen = 70,
  ruby = 71,
  deepBlue = 72,
  silver = 73,
}

enum TEXT_STYLES {
  black = "BLACK", // #000
  grey = "GREY", // #888
  white = "WHITE", // #fff
  red = "RED", // #f00
  green = "GREEN", // #0f0
  yellow = "YELLOW", // #ff0
  topaz = "TOPAZ", // #FFB76B
  celedon = "CELADON", // #AFDBC3
  babyBlue = "BABYBLUE", // #8FD3F3
  paleLavender = "PALELAVENDAR", // #D7C3F3
  paleGold = "PALEGOLD", // #DBC787
  lightPink = "LIGHTPINK", // #FFBFBF
  pearlAqua = "PEARLAQUA", // #83CFCF
  paleSilver = "PALESILVER", // #CFC3AB
  newLine = "NEWLINE",
  newLineSmaller = "NEWLINE_SMALLER",
  tinyFont = "TINYFONT",
  mediumFont = "MEDIUMFONT",
  smallFont = "SMALLFONT",
  outline = "OUTLINE",
  outlineOff = "OUTLINE_OFF",
}

// Plugin configuration
export const TITLE = "Objective Assistant";
export const WINDOW_WIDTH = 410;
export const WINDOW_HEIGHT = 355;
export const WINDOW_HEIGHT_MIN = 150;
export const BACKGROUND_COLOUR = COLOURS.darkPurple;
export const FOREGROUND_COLOUR = COLOURS.lightPurple;
export const UI_VALUE_WIDTH = 100;
export const UI_VALUE_HEIGHT = 12;
export const UI_LINE_LENGTH = 40;
export const WARNING_DAYS = 31;
export const SUCCESS_COLOUR = `{${TEXT_STYLES.green}}`;
export const ERROR_COLOUR = `{${TEXT_STYLES.red}}`;
export const WARNING_COLOUR = `{${TEXT_STYLES.topaz}}`;
export const INFO_COLOUR = `{${TEXT_STYLES.paleGold}}`;
export const READABLE_ERROR_COLOUR = `{${TEXT_STYLES.lightPink}}`;
export const DISABLED_COLOUR = `{${TEXT_STYLES.grey}}`;
export const TEXT_COLOUR = `{${TEXT_STYLES.white}}`;
export const COLUMN_HEADER_COLOUR = `{${TEXT_STYLES.black}}`;
export const SAVED_DATA = {
  automatePrices: "automate-prices",
  pricingStrategy: "pricing-strategy",
  automateShopPrices: "automate-shop-prices",
  shopPricingStrategy: "shop-pricing-strategy",
  automateParkEntrance: "automate-park-entrance",
  parkEntranceStrategy: "park-entrance-strategy",
};

// Fixed constants based on game
export const TICKS_PER_SECOND = 40;
export const TICKS_PER_MONTH = 16384;
export const TICKS_PER_YEAR = TICKS_PER_MONTH * 8;
export const MONTH_DAYS = [31, 30, 31, 30, 31, 31, 30, 31];
export const DAYS_PER_YEAR = MONTH_DAYS.reduce((a, m) => a + m, 0);
export const TEMP_COLD = 12;
export const TEMP_HOT = 21;
export const RIDE_LIFECYCLE_NOT_CUSTOM_DESIGN = 1 << 18;
export const TRACK_DESIGN_FLAG = 1 << 5;
export const DAZZLING_COLOURS = [
  COLOURS.brightpurple,
  COLOURS.brightGreen,
  COLOURS.lightOrange,
  COLOURS.brightPink,
];

// This plugin works with OpenRCT2 0.5.0 or higher, which is when the new JS engine was introduced.
// However, some bugs are fixed and features are introduced in later versions. We need to track those that affect us:
//	- "Guests in the last 5 minutes" is a ride stat that is not exposed, and quite data intensive to calculate
//	- For stat requirements, number of inversions isn't exposed (we scan track instead but it isn't reliable)
//	- For stat requirements, underground percent is not exposed (we scan track instead but it isn't reliable)
export const API_VERSION_CUSTOMER_HISTORY = 128; // ride.customerHistory introduced in 0.5.8: https://github.com/OpenRCT2/OpenRCT2/pull/27497
export const API_VERSION_SECTION_LENGTH_FIX = 127; // ride.station[x].segmentLength didn't exist. Fixed in 0.5.7: https://github.com/OpenRCT2/OpenRCT2/pull/27298
export const API_VERSION_RIDE_POPULARITY_FIX = 127; // ride.popularity didn't exist. Fixed in 0.5.7: https://github.com/OpenRCT2/OpenRCT2/pull/27291
export const API_VERSION_STAFF_FIX = 116; // "Best staff" award didn't require 1 of each staff type. Fixed in 0.5.4: https://github.com/OpenRCT2/OpenRCT2/pull/26843
export const API_VERSION_FLYING_RC_FIX = 113; // Flying rollercoaster didn't negate "Number of drops" stat requirement when inversion is present. Fixed in 0.5.1: https://github.com/OpenRCT2/OpenRCT2/pull/26420
export const API_VERSION_MINIMUM = 111;
// API VERSIONS:
//	0.5.8		127
//	0.5.7		124
//	0.5.6		124
//	0.5.5		122
//	0.5.4		116
//	0.5.3		115
//	0.5.2		114
//	0.5.1		113
//	0.5.0		111

export const ICONS = {
  objective: {
    frameBase: 5511,
    frameCount: 16,
    frameDuration: 2,
  },
  crowd: {
    frameBase: 5568,
    frameCount: 8,
    frameDuration: 2,
  },
  chart: {
    frameBase: 5375,
    frameCount: 16,
    frameDuration: 2,
  },
  coasters: {
    frameBase: 5546,
    frameCount: 5,
    frameDuration: 2,
  },
  money: {
    frameBase: 5253,
    frameCount: 8,
    frameDuration: 2,
  },
  burger: {
    frameBase: 5351,
    frameCount: 16,
    frameDuration: 2,
  },
  awards: "awards" as IconName,
  stats: {
    frameBase: 5407,
    frameCount: 16,
    frameDuration: 2,
  },
  info: 5129,
  certificate: 5115,
  rosetteRed: 5470,
  rosetteGreen: 5472,
  thumbsDown: 5480,
  rosetteBlue: 5481,
  arrowGreenUp: 5130,
  arrowRedDown: 5131,
  greenLight: 29384,
  redLight: 29376,
  yellowLight: 29380,
};
