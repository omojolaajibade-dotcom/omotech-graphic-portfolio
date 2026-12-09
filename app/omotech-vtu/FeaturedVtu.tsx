import Link from "next/link";
import styles from "./portfolio.module.css";

export default function FeaturedVtu() {
  return (
    <section className={styles.feature} aria-labelledby="featured-vtu">
      <div className={`wrap ${styles.featureGrid}`}>
        <div>
          <p className={styles.kicker}>Featured project · Live web application</p>
          <h2 id="featured-vtu">Omotech VTU</h2>
          <p className={styles.summary}>
            A mobile-first airtime and data platform by Omojola Kazeem Ajibade.
            Explore the customer experience, system architecture and wallet
            safeguards behind the live application.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/omotech-vtu/">Read the case study</Link>
            <a className={styles.secondary} href="https://omotech.com.ng/">View live app ↗</a>
          </div>
        </div>
        <img className={styles.hero} src="/portfolio/omotech-vtu/app-showcase.webp"
          width={1000} height={622} loading="lazy"
          alt="Omotech VTU login, Buy Data, and customer dashboard screen mockups" />
      </div>
    </section>
  );
}
