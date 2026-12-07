import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reel } from "@/reel/Reel";

export const metadata: Metadata = {
  title: "Feature film",
  robots: { index: false, follow: false },
};

/**
 * Where the home page's feature film is made: open it to watch the film play, or record it
 * frame by frame with ?record. Only served by the dev server.
 */
export default function ReelPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Reel />;
}
