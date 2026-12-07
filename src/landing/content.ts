/**
 * Words and details for the landing page sections, in one place. Safe to use on the server.
 *
 * ── Fill these in ──
 * Until a value is set, the page shows a placeholder in [brackets] and that link does nothing.
 */
export const CONTACT = {
  /** WhatsApp number with the country code, digits only, e.g. "919876543210". */
  whatsapp: "",
  /** e.g. "hello@example.com" */
  email: "",
  /** Instagram handle without the @. */
  instagram: "",
};

/** Where the footer's legal links go, once those pages exist, e.g. "/privacy". */
export const LEGAL = [
  { label: "Privacy", href: "" },
  { label: "Terms", href: "" },
  { label: "Refunds", href: "" },
];

/** Where every "Create your invite" button goes. */
export const CREATE_HREF = "/create";

/** Where "See designs" and "See all designs" go. Point it at the designs page once it exists. */
export const ALL_DESIGNS_HREF = "/create";

/** The sample invite link shown in "How it works": your domain and a couple's page. */
export const SAMPLE_LINK = { site: "weavetheknot.in/", page: "meera-weds-arjun" };

/** The sample couple's wedding, which the live countdown in "Features" ticks down to (IST). */
export const SAMPLE_WEDDING = "2027-11-21T19:00:00+05:30";

export const whatsappHref = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}` : undefined;
export const whatsappLabel = CONTACT.whatsapp ? `+${CONTACT.whatsapp}` : "[WhatsApp number]";
export const emailHref = CONTACT.email ? `mailto:${CONTACT.email}` : undefined;
export const emailLabel = CONTACT.email || "[email]";
export const instagramHref = CONTACT.instagram ? `https://instagram.com/${CONTACT.instagram}` : undefined;
export const instagramLabel = CONTACT.instagram ? `@${CONTACT.instagram}` : "[@handle]";

export interface Design {
  name: string;
  tradition: string;
  src: string;
}

export const DESIGNS: Record<string, Design> = {
  sindoor: { name: "Sindoor", tradition: "Red and ivory", src: "/landing/cover-sindoor.png" },
  rajwada: { name: "Rajwada", tradition: "Rajasthani", src: "/landing/cover-rajwada.png" },
  kanjivaram: { name: "Kanjivaram", tradition: "South Indian", src: "/landing/cover-kanjivaram.png" },
  bibaho: { name: "Shubho Bibaho", tradition: "Bengali", src: "/landing/cover-shubho-bibaho.png" },
  karaj: { name: "Anand Karaj", tradition: "Sikh", src: "/landing/cover-anand-karaj.png" },
  nikah: { name: "Nikah", tradition: "Muslim", src: "/landing/cover-nikah.png" },
  minimal: { name: "Minimal", tradition: "Modern", src: "/landing/cover-minimal.png" },
};

/** Why a website: how a printed card and a PDF on WhatsApp compare. */
export type Mark = "no" | "some";
export const COMPARE: { label: string; card: [Mark, string]; pdf: [Mark, string]; us: string }[] = [
  {
    label: "Change a time after sending",
    card: ["no", "Reprint"],
    pdf: ["no", "Send a new one"],
    us: "Everyone sees it live",
  },
  {
    label: "Collect RSVPs",
    card: ["no", "Phone calls"],
    pdf: ["some", "Replies in chat"],
    us: "Per function, with headcount",
  },
  {
    label: "Directions to every venue",
    card: ["some", "Address only"],
    pdf: ["some", "Pins sent separately"],
    us: "One tap to Maps",
  },
  {
    label: "Reminders before each function",
    card: ["no", "None"],
    pdf: ["no", "Sent by hand"],
    us: "Sent automatically",
  },
  {
    label: "Photos from every function",
    card: ["no", "None"],
    pdf: ["no", "Lost in the chat"],
    us: "One album per function",
  },
  {
    label: "Family living abroad",
    card: ["no", "Courier"],
    pdf: ["some", "Forwarded around"],
    us: "One link that opens anywhere",
  },
];

/** Everything in every invite, listed under the comparison in "Why a website". */
export const ALL_FEATURES = [
  "No app to install",
  "A rich preview in WhatsApp",
  "Tap-to-open doors",
  "Music",
  "A live countdown",
  "Hindi or English, in one tap",
  "A card for every function",
  "Dress codes",
  "Directions to every venue",
  "Add to calendar",
  "RSVP for each function, with headcount",
  "Private events behind a code",
  "Travel and stay details",
  "A photo album for each function",
  "Edits that reach everyone, no resending",
  "Automatic reminders",
  "Your whole guest list in one place",
  "Designs for every tradition",
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Do my guests need to download an app?",
    a: "No. Your invite is a website. It opens straight from the link in WhatsApp, on any phone.",
  },
  {
    q: "Can I change details after sharing?",
    a: "Yes. Edit any time and everyone sees the latest version at the same link. No resending.",
  },
  {
    q: "How do RSVPs work?",
    a: "Guests pick the functions they are coming to and how many people are coming. Every reply shows up in your guest list.",
  },
  {
    q: "Can some functions be private?",
    a: "Yes. Lock a function with a code, and only guests who have the code can see it.",
  },
  {
    q: "Which languages are available?",
    a: "Hindi and English. Guests switch between them with one tap.",
  },
  {
    q: "How much does it cost?",
    a: "Each design has its own price, shown with the design. Message us on WhatsApp if you have any questions about it.",
  },
  {
    q: "How do I get started?",
    a: "Tap Create your invite, or message us on WhatsApp and we will help you set it up.",
  },
];
