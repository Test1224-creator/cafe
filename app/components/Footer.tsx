"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import logo from "../images/favicon.webp";
import styles from "../styles/Footer.module.css";

/** index matches Date.getDay(): 0 = Sunday */
const hours = [
  { day: "Sunday", time: "8:00–01:00" },
  { day: "Monday", time: "8:00–23:00" },
  { day: "Tuesday", time: "8:00–23:00" },
  { day: "Wednesday", time: "8:00–23:00" },
  { day: "Thursday", time: "8:00–23:00" },
  { day: "Friday", time: "8:00–01:00" },
  { day: "Saturday", time: "8:00–01:00" },
];

// show Monday first
const week = [1, 2, 3, 4, 5, 6, 0];

const pages = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Orders", href: "#order" },
  { label: "Locations", href: "#contact" },
];

// today's weekday, read on the client only so the server HTML has no highlight
const subscribeDay = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};
const getDay = () => new Date().getDay();
const getServerDay = () => -1;

export default function Footer() {
  const today = useSyncExternalStore(subscribeDay, getDay, getServerDay);
  const [subscribed, setSubscribed] = useState(false);

  // no mailing list yet: confirm on the page
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.newsletter}>
            <p className={styles.label}>Little letters</p>
            <p className={styles.pitch}>
              One email when a new roast or seasonal bake lands.{" "}
              <em>Nothing else.</em>
            </p>
            {subscribed ? (
              <p className={styles.thanks} role="status">
                You&apos;re on the list. See you soon.
              </p>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  aria-label="Email address"
                  className={styles.input}
                />
                <button
                  type="submit"
                  className={styles.send}
                  aria-label="Subscribe"
                >
                  →
                </button>
              </form>
            )}
          </div>

          <div>
            <p className={styles.label}>Hours</p>
            <ul className={styles.hours}>
              {week.map((d) => (
                <li
                  key={hours[d].day}
                  className={d === today ? styles.today : undefined}
                >
                  <span>{hours[d].day}</span>
                  <span>{hours[d].time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={styles.label}>Cafés</p>
            <address className={styles.address}>
              <p>
                14-B, MM Alam Road
                <br />
                Gulberg III, Lahore
              </p>
              <p>
                Plot 7, Block 4
                <br />
                Clifton, Karachi
              </p>
              <p>
                <a href="tel:+924211234567">+92 42 1123 4567</a>
                <br />
                <a href="mailto:hello@brewora.pk">hello@brewora.pk</a>
              </p>
            </address>
          </div>

          <div>
            <p className={styles.label}>Pages</p>
            <ul className={styles.pages}>
              {pages.map((p) => (
                <li key={p.label}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <Link href="/" aria-label="Brewora home">
            <Image src={logo} alt="Brewora" className={styles.logo} />
          </Link>
          <p>© 2026 Brewora Coffee House</p>
          <p>Yesterday&apos;s pastries at half price after 21:00</p>
        </div>
      </div>
    </footer>
  );
}
