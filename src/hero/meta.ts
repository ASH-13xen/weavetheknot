/** Names, words and colours of the scroll-story hero options. Safe to use on the server. */

export const BRAND = "Weave the Knot";

export const VARIANT_IDS = ["peacock", "diya", "kabootar"] as const;
export type VariantId = (typeof VARIANT_IDS)[number];

export const isVariant = (v: string): v is VariantId => (VARIANT_IDS as readonly string[]).includes(v);

export interface VariantMeta {
  id: VariantId;
  name: string;
  hindi: string;
  idea: string;
  endTitle: string;
  endEm: string;
  endText: string;
  /** CSS custom properties: -d for day, -n for night (only the diya goes to night). */
  vars: Record<string, string>;
}

export const VARIANTS: Record<VariantId, VariantMeta> = {
  peacock: {
    id: "peacock",
    name: "Peacock",
    hindi: "मोर",
    idea: "The card folds into a paper peacock. Its tail fans open and turns into the phone screen.",
    endTitle: "From one printed card",
    endEm: "to every guest's phone.",
    endText: "No courier, no print run, no heavy video files. One link opens the whole invite on any phone.",
    vars: {
      "--bg-d": "radial-gradient(120% 90% at 72% 42%, #FFFDF8 0%, #FBF4E8 45%, #F1E4CE 100%)",
      "--ink-d": "#14273D",
      "--soft-d": "#4F5D6E",
      "--accent-d": "#1B4F8C",
      "--btn-d": "#14396B",
      "--btnink-d": "#FFF8EC",
    },
  },
  diya: {
    id: "diya",
    name: "Diya",
    hindi: "दीया",
    idea: "The card folds into a lamp. The wick catches, evening falls, and its light floats into the phone.",
    endTitle: "Light up",
    endEm: "every guest's phone.",
    endText: "One link on WhatsApp opens your invite, with music, every function and the way to the venue.",
    vars: {
      "--bg-d": "radial-gradient(120% 90% at 68% 45%, #FFFBF3 0%, #F8EBD6 55%, #EFD9BC 100%)",
      "--bg-n": "radial-gradient(90% 80% at 60% 60%, #2C2448 0%, #151935 55%, #0A0D1F 100%)",
      "--ink-d": "#3A1D10",
      "--ink-n": "#F6EEDF",
      "--soft-d": "#6E4A38",
      "--soft-n": "#CBBFAD",
      "--accent-d": "#A8441A",
      "--accent-n": "#F2B451",
      "--btn-d": "#8E2A12",
      "--btn-n": "#F2B451",
      "--btnink-d": "#FFF6E8",
      "--btnink-n": "#1D1408",
    },
  },
  kabootar: {
    id: "kabootar",
    name: "Kabootar",
    hindi: "कबूतर",
    idea: "The card folds into a paper pigeon that flies your invite to the phone and drops it in.",
    endTitle: "Kabootar ja ja ja,",
    endEm: "straight to every phone.",
    endText: "Send one link on WhatsApp. Guests open it, RSVP and find the venue, with nothing to install.",
    vars: {
      "--bg-d": "linear-gradient(180deg, #FDF3F0 0%, #FBE8E3 55%, #F5D6CF 100%)",
      "--ink-d": "#3F2430",
      "--soft-d": "#76525E",
      "--accent-d": "#9A4F5C",
      "--btn-d": "#8C4554",
      "--btnink-d": "#FFF6F3",
    },
  },
};
