import type { Metadata } from "next";
import ExpertPageClient from "./ExpertPageClient";

type Props = {
  params: Promise<{ slug: string }>;
};

import { createClient } from "../../../lib/superbase/server";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: expert } = await supabase
    .from("experts")
    .select("name, profession, city, state, mode, review_count")
    .eq("slug", slug)
    .eq("status", "approved")
    .single();

  if (!expert) return {
    title: "Expert Not Found | ADHD Friendly Psychs",
    description: "This expert could not be found.",
  };

  const modeText = expert.mode === "both" ? "Online & In-Person"
    : expert.mode === "online" ? "Online" : "In-Person";

  return {
    title: `${expert.name} - ${expert.profession} in ${expert.city} | ADHD Friendly Psychs`,
    description: `${expert.name} is an ADHD-friendly ${expert.profession} based in ${expert.city}, ${expert.state}. Available ${modeText}.`,
    keywords: [`ADHD ${expert.profession}`, `${expert.name}`, `ADHD specialist ${expert.state}`],
    openGraph: {
      title: `${expert.name} | ADHD Friendly Psychs`,
      description: `ADHD-friendly ${expert.profession} in ${expert.city}. ${expert.review_count} community reviews.`,
      type: "profile",
    },
  };
}

export default async function ExpertPage({ params }: Props) {
  const { slug } = await params;
  return <ExpertPageClient slug={slug} />;
}
