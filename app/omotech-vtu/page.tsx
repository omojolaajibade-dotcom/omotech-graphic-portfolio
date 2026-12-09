import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import styles from "./portfolio.module.css";

export const metadata: Metadata = {
  title: "Omotech VTU — Full-Stack Case Study | Omojola Kazeem Ajibade",
  description: "A live airtime and data web app. Explore the interface, FastAPI architecture, Paystack funding and wallet transaction handling.",
};

const assets = "/portfolio/omotech-vtu";
const groups = [
  {
    title: "Customer experience",
    summary: "Customers can register, fund a wallet, purchase airtime or data, and find transactions by reference or ID.",
    panels: [
      ["account-and-dashboard.jpg", "Login, live registration and dashboard"],
      ["purchases-and-wallet.jpg", "Airtime, data, wallet preview and transaction history"],
    ],
  },
  {
    title: "System architecture",
    summary: "FastAPI runs on Render and connects to PostgreSQL, Paystack and the VTU providers. Cloudflare handles DNS and CDN, and GitHub tracks the source.",
    panels: [
      ["system-architecture.jpg", "Overall system architecture and deployment path"],
      ["transaction-workflow.jpg", "Transaction processing, provider routing and wallet outcomes"],
    ],
  },
];

export default function OmotechVtuCaseStudy() {
  return (
    <>
      <Header />
      <main className={styles.case}>
        <div className="wrap">
          <Link className={styles.back} href="/#portfolio">← Back to selected work</Link>
          <p className={styles.kicker}>Full-stack development · Live project</p>
          <h1>Omotech VTU</h1>
          <p className={styles.summary}>
            I built the customer-facing web app and backend workflows for wallet funding,
            purchase fulfilment and transaction visibility.
          </p>
          <a className={styles.primary} href="https://omotech.com.ng/">View live app ↗</a>
          {groups.map((group) => (
            <section className={styles.section} key={group.title}>
              <h2>{group.title}</h2>
              <p>{group.summary}</p>
              <div className={styles.panels}>
                {group.panels.map(([file, caption]) => (
                  <figure key={file}>
                    <a href={`${assets}/${file}`}>
                      <img src={`${assets}/${file}`} width={1575} height={1050}
                        loading="lazy" alt={caption} />
                    </a>
                    <figcaption>{caption} · open full size</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
          <section className={styles.section}>
            <h2>Wallet and purchase safeguards</h2>
            <p>Pending purchases reserve funds. A debit posts once, after confirmed provider success.
              A definite failure releases the reserve. An unresolved provider response is checked before
              any further action, with no fallback submission while the first request is uncertain.</p>
          </section>
          <section className={styles.section}>
            <h2>Technology stack</h2>
            <p>HTML, CSS, JavaScript · Python, FastAPI · PostgreSQL · Paystack · GN Data, Ridamsub · Render · Cloudflare · GitHub</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
