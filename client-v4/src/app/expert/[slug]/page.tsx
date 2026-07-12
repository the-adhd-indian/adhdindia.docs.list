import type { Metadata } from "next";
import ExpertPageClient from "./ExpertPageClient";
import { createClient } from "../../../lib/superbase/server";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: expert } = await supabase
    .from("professionals")
    .select(`
      full_name,
      profession,
      city,
      province,
      mode,
      review_count,
      slug,
      approved_status
    `)
    .eq("slug", slug)
    .eq("approved_status", "approved")
    .single();

  if (!expert) {
    return {
      title: "Expert Not Found | ADHD Friendly Psychs",
      description: "This expert could not be found.",
    };
  }

  const modeText =
    expert.mode.includes("online") && expert.mode.includes("offline")
      ? "Online & In-Person"
      : expert.mode.includes("online")
      ? "Online"
      : expert.mode.includes("offline")
      ? "In-Person"
      : "Not specified";

  return {
    title: `${expert.full_name} • ${expert.profession}${
      expert.city ? ` • ${expert.city}` : ""
    } | ADHD Friendly Psychs`,

    description: `${expert.full_name} is an ADHD-friendly ${
      expert.profession
    }${
      expert.city ? ` based in ${expert.city}` : ""
    }${
      expert.province ? `, ${expert.province}` : ""
    }. Available for ${modeText.toLowerCase()} consultations.`,

    keywords: [
      expert.full_name,
      expert.profession,
      expert.city ?? "",
      expert.province ?? "",
      "ADHD",
      "ADHD specialist",
      "ADHD psychiatrist",
      "ADHD therapist",
      "ADHD coach",
      "ADHD Friendly Psychs",
    ],

    openGraph: {
      title: `${expert.full_name} | ADHD Friendly Psychs`,
      description: `${expert.profession}${
        expert.city ? ` in ${expert.city}` : ""
      }. ${expert.review_count ?? 0} community reviews.`,
      type: "profile",
    },

    twitter: {
      card: "summary",
      title: `${expert.full_name} | ADHD Friendly Psychs`,
      description: `${expert.profession}${
        expert.city ? ` in ${expert.city}` : ""
      }. ${expert.review_count ?? 0} community reviews.`,
    },
  };
}


export default async function ExpertPage({ params }: Props) {
  const { slug } = await params;

  return <ExpertPageClient slug={slug} />;
}