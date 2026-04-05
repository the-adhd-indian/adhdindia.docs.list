import type { Metadata } from "next";
import ExpertPageClient from "./ExpertPageClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/experts/${slug}`,
      { next: { revalidate: 3600 } },
    );
    const data = await res.json();

    if (!data.success) {
      return {
        title: "Expert Not Found | ADHD Friendly Psychs",
        description: "This expert could not be found.",
      };
    }

    const expert = data.data;
    const modeText =
      expert.mode === "both"
        ? "Online & In-Person"
        : expert.mode === "online"
          ? "Online"
          : "In-Person";

    return {
      title: `${expert.name} - ${expert.profession} in ${expert.city} | ADHD Friendly Psychs`,
      description: `${expert.name} is an ADHD-friendly ${expert.profession} based in ${expert.city}, ${expert.state}. Available ${modeText}. Find contact details, consultation fees and community reviews.`,
      keywords: [
        `ADHD ${expert.profession}`,
        `ADHD friendly doctor ${expert.city}`,
        `${expert.name}`,
        `ADHD specialist ${expert.state}`,
        `${expert.profession} ${expert.city}`,
      ],
      openGraph: {
        title: `${expert.name} | ADHD Friendly Psychs`,
        description: `ADHD-friendly ${expert.profession} in ${expert.city}. ${expert.review_count} community reviews.`,
        type: "profile",
      },
    };
  } catch {
    return {
      title: "Expert | ADHD Friendly Psychs",
      description: "Find ADHD-friendly professionals in India.",
    };
  }
}

export default async function ExpertPage({ params }: Props) {
  const { slug } = await params;
  return <ExpertPageClient slug={slug} />;
}
