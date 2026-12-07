/**
 * What the feature film shows, and when: the sample wedding, the taps on the phone and the
 * red-pen notes beside it. Points on the phone are in screen pixels of a 390 × 844 phone.
 */

export const COUPLE = {
  bride: "Meera",
  groom: "Arjun",
  brideHi: "मीरा",
  groomHi: "अर्जुन",
  date: "21 · 11 · 2027",
  dateHi: "२१ · ११ · २०२७",
  city: "Jaipur, Rajasthan",
  cityHi: "जयपुर, राजस्थान",
  link: "weavetheknot.in/meera-weds-arjun",
};

export interface Fn {
  name: string;
  nameHi: string;
  day: string;
  time: string;
  venue: string;
  dress: string;
  swatches: string[];
}

export const FUNCTIONS: Fn[] = [
  {
    name: "Haldi",
    nameHi: "हल्दी",
    day: "Fri, 19 Nov",
    time: "10:00 am",
    venue: "The Courtyard, Neelkanth Haveli",
    dress: "Shades of yellow",
    swatches: ["#f2c230", "#ffe08a", "#fff3cf"],
  },
  {
    name: "Mehendi",
    nameHi: "मेहंदी",
    day: "Fri, 19 Nov",
    time: "4:00 pm",
    venue: "Garden Lawns, Neelkanth Haveli",
    dress: "Greens and pinks",
    swatches: ["#3f8f4a", "#9cc97a", "#e78fb3"],
  },
  {
    name: "Sangeet",
    nameHi: "संगीत",
    day: "Sat, 20 Nov",
    time: "7:00 pm",
    venue: "Sheesh Mahal Gardens, Amer Road",
    dress: "Jewel tones",
    swatches: ["#0f6b5c", "#23408e", "#7a1f8f"],
  },
  {
    name: "Wedding",
    nameHi: "विवाह",
    day: "Sun, 21 Nov",
    time: "8:00 pm",
    venue: "Jai Niwas Bagh",
    dress: "Red, gold and ivory",
    swatches: ["#a3102a", "#c9a24a", "#fff4e0"],
  },
  {
    name: "Reception",
    nameHi: "रिसेप्शन",
    day: "Mon, 22 Nov",
    time: "7:30 pm",
    venue: "The Amber Court",
    dress: "Pastels",
    swatches: ["#f4c7c3", "#c9dcf0", "#e8e1f5"],
  },
];

export const GUESTS = [
  { name: "Sharma family", side: "Bride's side", count: 4, status: "Coming" },
  { name: "Rathore family", side: "Groom's side", count: 6, status: "Coming" },
  { name: "Mehta family", side: "Bride's side", count: 2, status: "Pending" },
  { name: "Iyer family", side: "Groom's side", count: 3, status: "Coming" },
  { name: "Khan family", side: "Bride's side", count: 2, status: "Can't come" },
  { name: "Kapoor family", side: "Groom's side", count: 5, status: "Pending" },
  { name: "Das family", side: "Bride's side", count: 4, status: "Coming" },
] as const;

export type Motif = "arch" | "scallop" | "temple" | "alpona" | "lotus" | "jaali" | "minimal";

export interface Design {
  name: string;
  tradition: string;
  bg: string;
  ink: string;
  motif: Motif;
}

export const DESIGNS: Design[] = [
  { name: "Sindoor", tradition: "Red and ivory", bg: "#a3102a", ink: "#f6dfb5", motif: "arch" },
  { name: "Rajwada", tradition: "Rajasthani", bg: "#f3e2c0", ink: "#7a1b2a", motif: "scallop" },
  { name: "Kanjivaram", tradition: "South Indian", bg: "#0f4d3f", ink: "#e6c068", motif: "temple" },
  { name: "Shubho Bibaho", tradition: "Bengali", bg: "#fffaf2", ink: "#c8102e", motif: "alpona" },
  { name: "Anand Karaj", tradition: "Sikh", bg: "#f6d49a", ink: "#8a2f10", motif: "lotus" },
  { name: "Nikah", tradition: "Muslim", bg: "#12355b", ink: "#e8d6a8", motif: "jaali" },
  { name: "Minimal", tradition: "Modern", bg: "#ffffff", ink: "#2b1216", motif: "minimal" },
];

/** A tap on the phone, or a drag when it has somewhere to go. */
export interface Tap {
  at: number;
  x: number;
  y: number;
  to?: readonly [number, number];
}

export const TAPS: Tap[] = [
  { at: 3.6, x: 150, y: 450 },
  { at: 4.9, x: 195, y: 470 },
  { at: 7.7, x: 176, y: 796 },
  { at: 8.4, x: 176, y: 796 },
  { at: 9.25, x: 200, y: 640, to: [200, 400] },
  { at: 12.3, x: 351, y: 72 },
  { at: 14.3, x: 311, y: 72 },
  { at: 14.75, x: 200, y: 660, to: [200, 330] },
  { at: 15.55, x: 330, y: 280, to: [110, 280] },
  { at: 16.55, x: 330, y: 280, to: [110, 280] },
  { at: 18.9, x: 125, y: 408 },
  { at: 21.6, x: 261, y: 408 },
  { at: 23.9, x: 293, y: 796 },
  { at: 24.6, x: 32, y: 434 },
  { at: 24.85, x: 32, y: 480 },
  { at: 25.1, x: 32, y: 526 },
  { at: 25.5, x: 352, y: 578 },
  { at: 25.8, x: 352, y: 578 },
  { at: 26.1, x: 51, y: 652 },
  { at: 26.5, x: 195, y: 717 },
  { at: 27.55, x: 200, y: 640, to: [200, 290] },
  { at: 28.5, x: 195, y: 178 },
  { at: 31.0, x: 195, y: 246 },
  { at: 33.6, x: 195, y: 314 },
  { at: 34.3, x: 326, y: 272 },
  { at: 37.0, x: 316, y: 371 },
  { at: 37.9, x: 195, y: 585 },
  { at: 40.7, x: 195, y: 158 },
  { at: 41.1, x: 195, y: 312 },
  { at: 43.5, x: 312, y: 158 },
];

/** A red-pen note beside the phone, pointing at a spot on its screen. */
export interface Note {
  lines: string[];
  side: "l" | "r";
  /**
   * Top of the note on the 540 × 675 stage. Keep it at 166 or more: on phones the top of the stage
   * sits over the red, where only the phone itself shows (see .film video in MarkerHero.module.css).
   */
  y: number;
  at: number;
  out: number;
  /** The spot it points at, on the phone. */
  to: readonly [number, number];
  tilt: number;
}

export const NOTES: Note[] = [
  { lines: ["lands in the chat", "as a beautiful", "preview"], side: "l", y: 300, at: 1.4, out: 3.85, to: [16, 440], tilt: -4 },
  { lines: ["tap, and the", "doors swing", "open"], side: "r", y: 288, at: 4.15, out: 5.95, to: [246, 470], tilt: 3 },
  { lines: ["music plays the", "moment it opens"], side: "l", y: 470, at: 6.9, out: 9.25, to: [22, 796], tilt: -3 },
  { lines: ["a live countdown", "to the big day"], side: "r", y: 232, at: 10.0, out: 12.15, to: [352, 374], tilt: 3 },
  { lines: ["Hindi, English or", "your language,", "in one tap"], side: "l", y: 172, at: 12.6, out: 14.65, to: [292, 72], tilt: -3 },
  { lines: ["every function", "gets its own card"], side: "r", y: 176, at: 15.3, out: 17.75, to: [368, 260], tilt: 3 },
  { lines: ["a dress code", "for each one"], side: "l", y: 300, at: 17.45, out: 19.05, to: [64, 347], tilt: -3 },
  { lines: ["one tap to", "the venue map"], side: "r", y: 330, at: 19.6, out: 21.35, to: [246, 548], tilt: 3 },
  { lines: ["saved to their", "calendar, with", "a reminder"], side: "l", y: 172, at: 22.0, out: 23.75, to: [26, 92], tilt: -3 },
  { lines: ["RSVP for every", "function, in", "seconds"], side: "r", y: 218, at: 24.5, out: 27.5, to: [338, 434], tilt: 3 },
  { lines: ["private events?", "only for guests", "with the code"], side: "l", y: 362, at: 29.0, out: 30.85, to: [38, 584], tilt: -3 },
  { lines: ["travel and stay,", "sorted for", "every guest"], side: "r", y: 330, at: 31.6, out: 33.45, to: [352, 601], tilt: 3 },
  { lines: ["all the photos,", "one album for", "each function"], side: "l", y: 430, at: 34.6, out: 36.1, to: [22, 776], tilt: -3 },
  { lines: ["change anything,", "everyone sees it.", "no resending!"], side: "r", y: 186, at: 38.1, out: 40.6, to: [360, 371], tilt: 3 },
  { lines: ["reminders go out", "by themselves"], side: "l", y: 172, at: 39.35, out: 40.75, to: [20, 92], tilt: -3 },
  { lines: ["your whole", "guest list, in", "one place"], side: "r", y: 236, at: 41.6, out: 43.5, to: [368, 234], tilt: 3 },
  { lines: ["designs for", "every tradition"], side: "l", y: 262, at: 44.2, out: 46.6, to: [40, 430], tilt: -3 },
];
