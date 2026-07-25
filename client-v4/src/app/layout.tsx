import type { Metadata } from "next";
import { Nunito, Lexend } from "next/font/google";
import "./globals.css";
import "boxicons/css/boxicons.min.css";
import ClientLayout from "./ClientLayout";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ADHD Friendly Psychs | Find Your Kind of Therapist",
  description:
    "Find ADHD-friendly therapists and psychiatrists in India. Crowdsourced by the ADHD community.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${lexend.variable} min-h-screen bg-[#f8f9fc] font-sans text-[#1a1a2e]`}
        data-theme="light"
        data-font="standard"
        data-sound="off"
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
