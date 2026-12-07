export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

export interface Fonts {
  serif: string;
  sans: string;
  script: string;
  deva: string;
}

/** Sizes in CSS pixels, measured from the pinned stage. */
export interface Layout {
  w: number;
  h: number;
  dpr: number;
  mobile: boolean;
  card: Rect;
  phone: Rect;
  screen: Rect;
  screenRadius: number;
  fonts: Fonts;
}

export interface Pointer {
  x: number;
  y: number;
  active: boolean;
}

/** What the page around the canvas should do at this point of the scroll. */
export interface Cues {
  /** Phone screen content, 0 to 1. */
  lit: number;
  /** Circle that uncovers the screen, 0 to 1 (1 = fully shown). */
  reveal: number;
  /** Centre of that circle, as a share of the screen. */
  rx: number;
  ry: number;
  /** Page turning to night, 0 to 1. */
  dark: number;
  /** Second headline, 0 to 1. */
  copyB: number;
  /** The invite's lines animate in. */
  on: boolean;
}

export interface Scene {
  resize(layout: Layout): void;
  draw(ctx: CanvasRenderingContext2D, p: number, t: number, ptr: Pointer): Cues;
}
