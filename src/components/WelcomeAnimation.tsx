"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./WelcomeAnimation.module.css";

const storageKey = "warisan-pahang:welcome-seen";

export default function WelcomeAnimation() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const exitTimer = useRef<number | null>(null);

  const finishWelcome = useCallback(() => {
    try {
      window.localStorage.setItem(storageKey, "true");
    } catch {
      // Keep the intro usable when browser storage is unavailable.
    }

    setLeaving(true);
    exitTimer.current = window.setTimeout(() => setVisible(false), 650);
  }, []);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(storageKey) === "true") return;
    } catch {
      // Show the intro for this visit when browser storage is unavailable.
    }

    setVisible(true);
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1600 : 5000;
    const welcomeTimer = window.setTimeout(finishWelcome, duration);

    return () => {
      window.clearTimeout(welcomeTimer);
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    };
  }, [finishWelcome]);

  if (!visible) return null;

  return (
    <div className={`${styles.overlay} ${leaving ? styles.leaving : ""}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className={styles.orbit} aria-hidden="true">
        <span />
        <span />
      </div>
      <div className={styles.content}>
        <Image className={styles.mark} src="/logo-mark.svg" alt="" width={64} height={64} priority />
        <p className={styles.eyebrow}>A heritage journey begins</p>
        <h1 id="welcome-title">Welcome to <span>Warisan Pahang</span></h1>
        <p className={styles.subtitle}>Discover the stories, places and traditions of Pahang.</p>
        <div className={styles.progress} aria-hidden="true"><span /></div>
        <button className={styles.skip} onClick={finishWelcome}>Enter the website <span aria-hidden="true">→</span></button>
      </div>
      <span className={styles.coordinates} aria-hidden="true">03° 49&apos; N&nbsp;&nbsp; · &nbsp;&nbsp;103° 20&apos; E</span>
    </div>
  );
}
