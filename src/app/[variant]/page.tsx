import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroStage } from "@/hero/HeroStage";
import { VARIANTS, VARIANT_IDS, isVariant } from "@/hero/meta";

type Props = { params: Promise<{ variant: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return VARIANT_IDS.map((variant) => ({ variant }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { variant } = await params;
  if (!isVariant(variant)) return {};
  return { title: `${VARIANTS[variant].name} · hero option` };
}

export default async function VariantPage({ params }: Props) {
  const { variant } = await params;
  if (!isVariant(variant)) notFound();
  return (
    <main>
      <HeroStage id={variant} />
    </main>
  );
}
