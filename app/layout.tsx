import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Bhavya Bhatt | Portfolio", template: "%s | Bhavya Bhatt" },
  description: "Projects and research by Bhavya Bhatt, Honours B.Sc. double degree student in Computer Science and Physics at Lakehead University.",
  icons: [{ rel: "icon", url: "/favicon.svg" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
