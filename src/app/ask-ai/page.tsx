import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TravelChatbot } from "@/components/TravelChatbot";
import styles from "./page.module.css";

const title = "Ask Warisan | Pahang AI travel guide";
const description = "Ask about Pahang's heritage sites, transport, and what to fit into your trip.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  icons: { icon: "/logo-mark.svg" },
  other: { "page-type": "software", "site-kind": "software" },
};

export default function AskAiPage() {
  return <div className={styles.page}>
    <header className={styles.header}>
      <div className={styles.wrap}>
        <a href="#travel-chat" className={styles.skip}>Skip to chat</a>
        <Link href="/" className="brand" aria-label="Warisan Pahang home">
          <Image src="/logo-mark.svg" alt="" width={40} height={40} />
          <span><b>WARISAN</b><small>PAHANG</small></span>
        </Link>
        <Link href="/#discover" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> Browse places</Link>
      </div>
    </header>
    <main className={styles.wrap}>
      <section className={styles.layout} aria-labelledby="ask-warisan-title" data-enter>
        <div className={styles.intro}>
          <p className="eyebrow">Ask Warisan</p>
          <h1 id="ask-warisan-title">Pahang AI<br /> travel guide</h1>
          <p>{description}</p>
        </div>
        <div id="travel-chat" className={styles.chat} tabIndex={-1}>
          <TravelChatbot inline />
        </div>
      </section>
    </main>
  </div>;
}
