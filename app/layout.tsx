import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Bhavya Bhatt | Academic Portfolio", template: "%s | Bhavya Bhatt" },
  description: "Bhavya Bhatt researches trustworthy machine learning, EEG privacy, and mathematical optimization at Lakehead University. View papers, projects, resume, and academic CV.",
  icons: [{ rel: "icon", url: "/favicon.svg" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
