import type { Metadata } from "next";
import { Nunito, Lexend } from "next/font/google";
import "./globals.css";
import "boxicons/css/boxicons.min.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
export const metadata: Metadata = {
  title: "ADHD Friendly Psychs | Find Your Kind of Therapist",
  description: "Find ADHD-friendly therapists and psychiatrists in India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        data-theme="light"
        data-font="standard"
        data-sound="off"
        className={`${nunito.variable} ${lexend.variable}`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
