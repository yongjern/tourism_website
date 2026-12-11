import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/dm-sans";
import TravelChatbot from "@/components/TravelChatbot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Warisan Pahang | Heritage Journeys",
  description: "Discover the living heritage, flavours, stays, and stories of Pahang, Malaysia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<TravelChatbot /></body></html>;
}
