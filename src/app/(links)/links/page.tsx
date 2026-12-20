import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { DM_Sans } from "next/font/google";

import g63 from "./g63.webp";
import styles from "./links.module.css";

// latin-ext je potreban zbog slova "ž" u "Uslužna"
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AM Motors | Linkovi",
  description: "Otkup vozila | Uslužna prodaja",
  alternates: {
    canonical: "/links",
  },
  openGraph: {
    title: "AM Motors",
    description: "Otkup vozila | Uslužna prodaja",
    url: "/links",
  },
  twitter: {
    card: "summary_large_image",
    title: "AM Motors",
    description: "Otkup vozila | Uslužna prodaja",
  },
};

// Boji gornju traku browsera u crno na telefonu
export const viewport: Viewport = {
  themeColor: "#000000",
};

type LinkItem = {
  label: string;
  href: string;
  rel?: string;
};

const LINKS: LinkItem[] = [
  { label: "Naš sajt", href: "https://ammotors.rs" },
  {
    label: "carVertical popust",
    href: "https://www.carvertical.deal/3K4WRTQ/826FH7/?source_id=AFF&sub1=ammotors",
    // Google standard za affiliate linkove
    rel: "sponsored",
  },
  { label: "WhatsApp · 066 593 8839", href: "https://wa.me/381665938839" },
  { label: "WhatsApp · 061 146 4997", href: "https://wa.me/381611464997" },
];

function AmLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 773 255"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M181 0H265L336 254H257L208 80L84 254H0ZM419 0H499L572 131L693 0H772L717 254H642L669 122L573 224H528L471 122L439 254H364Z" />
    </svg>
  );
}

export default function LinksPage() {
  return (
    <main className={`${styles.page} ${dmSans.className}`}>
      <div className={styles.content}>
        <header className={styles.header}>
          <AmLogo className={styles.logo} />
          <h1 className={styles.title}>AM Motors</h1>
          <p className={styles.tagline}>
            Otkup vozila
            <span className={styles.divider} aria-hidden="true">
              |
            </span>
            Uslužna prodaja
          </p>
        </header>

        <nav aria-label="Linkovi">
          <ul className={styles.links}>
            {LINKS.map((link, index) => (
              <li
                key={link.href}
                className={styles.item}
                style={{ "--i": index } as CSSProperties}
              >
                <a className={styles.button} href={link.href} rel={link.rel}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.carStage} aria-hidden="true">
        <Image
          src={g63}
          alt=""
          className={styles.car}
          sizes="(max-width: 610px) 118vw, 720px"
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </main>
  );
}
