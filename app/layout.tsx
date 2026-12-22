import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "CareerTutor AI — Turn Your Dream Job Into a Learning Plan",
  description: "Understand your career readiness, close skill gaps, and build a personalized path to your target role.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><LanguageProvider>{children}</LanguageProvider><Analytics /></body>
    </html>
  );
}
