import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, Inter_Tight, Pinyon_Script, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

/** Handwriting, for the marker scribbles and red-pen notes in the hero. */
const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
});

const deva = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-deva",
});

export const metadata: Metadata = {
  title: { default: "Weave the Knot · Digital wedding invitations", template: "%s · Weave the Knot" },
  description: "Wedding invitations that open on every guest's phone: one link on WhatsApp, with music, every function, the venue map and RSVPs.",
};

export const viewport: Viewport = {
  themeColor: "#FBF6EE",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${script.variable} ${hand.variable} ${deva.variable}`}>
      <body>{children}</body>
    </html>
  );
}
