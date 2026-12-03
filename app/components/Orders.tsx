"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type FormEvent } from "react";
import croissant from "../images/classic1.webp";
import cinnamon from "../images/classic2.webp";
import muffin from "../images/classic3.webp";
import knot from "../images/classic4.webp";
import cookie from "../images/classic5.webp";
import almond from "../images/classic6.webp";
import styles from "../styles/Orders.module.css";

type Option = {
  name: string;
  detail: string;
  image: StaticImageData;
  /** what the quantity dropdown counts */
  unit: string;
};

const options: Option[] = [
  {
    name: "Breakfast box",
    detail: "From $24 · 1 day's notice",
    image: croissant,
    unit: "box",
  },
  {
    name: "Cinnamon tray",
    detail: "12 rolls · 2 days' notice",
    image: cinnamon,
    unit: "tray",
  },
  {
    name: "Muffin dozen",
    detail: "From $30 · 1 day's notice",
    image: muffin,
    unit: "dozen",
  },
  {
    name: "Brunch platter",
    detail: "Serves 10 · 2 days' notice",
    image: knot,
    unit: "platter",
  },
  {
    name: "Cookie jar",
    detail: "24 cookies · 1 day's notice",
    image: cookie,
    unit: "jar",
  },
  {
    name: "Office catering",
    detail: "From 20 guests · 5 days",
    image: almond,
    unit: "order",
  },
];

const quantities = [1, 2, 3, 4, 5];

export default function Orders() {
  const [selected, setSelected] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const option = options[selected];
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // keep the arrows' disabled state in step with the scroll position
  const updateEdges = () => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 2);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 2);
  };

  // move by one card
  const slide = (dir: 1 | -1) => {
    const t = trackRef.current;
    const card = t?.firstElementChild as HTMLElement | null;
    if (!t || !card) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  // No backend yet: confirm on the page so the flow can be tried end to end
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("name");
    setSentTo(String(name || "").trim() || "friend");
  };

  return (
    <section id="order" className={styles.section}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Orders</p>
        <h2 className={styles.title}>
          Boxes, brunches
          <br />
          and <em>big mornings.</em>
        </h2>
        <p className={styles.intro}>
          Pick what you need and tell us the day. We&apos;ll call you before
          19:00 to confirm.
        </p>
      </header>

      <div className={styles.slider}>
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={() => slide(-1)}
          disabled={atStart}
          aria-label="Previous items"
        >
          ←
        </button>
        <div
          ref={trackRef}
          onScroll={updateEdges}
          className={styles.grid}
          role="radiogroup"
          aria-label="What would you like to order?"
        >
          {options.map((o, i) => (
            <button
              key={o.name}
              type="button"
              role="radio"
              aria-checked={i === selected}
              className={`${styles.card} ${i === selected ? styles.cardActive : ""}`}
              onClick={() => {
                setSelected(i);
                setSentTo(null);
              }}
            >
              <span className={styles.check} aria-hidden>
                ✓
              </span>
              <span className={styles.imageWrap}>
                <Image
                  src={o.image}
                  alt=""
                  sizes="(max-width: 768px) 45vw, 180px"
                  className={styles.image}
                />
              </span>
              <span className={styles.cardName}>{o.name}</span>
              <span className={styles.cardDetail}>{o.detail}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={() => slide(1)}
          disabled={atEnd}
          aria-label="Next items"
        >
          →
        </button>
      </div>

      {sentTo ? (
        <div className={styles.thanks} role="status">
          <p className={styles.thanksTitle}>
            Thank you, <em>{sentTo}.</em>
          </p>
          <p className={styles.thanksText}>
            Your {option.name.toLowerCase()} request is in. We&apos;ll call you
            before 19:00 to confirm the details.
          </p>
          <button
            type="button"
            className={styles.again}
            onClick={() => setSentTo(null)}
          >
            Place another order
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span className={styles.label}>Quantity</span>
            <select name="quantity" className={styles.input} defaultValue="1">
              {quantities.map((q) => (
                <option key={q} value={q}>
                  {q} {option.unit}
                  {q > 1 && option.unit !== "dozen" ? "s" : ""}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Date</span>
            <input name="date" type="date" required className={styles.input} />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Name</span>
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              className={styles.input}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Phone</span>
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+1 555 000 0000"
              className={styles.input}
            />
          </label>
          <button type="submit" className={styles.submit}>
            Send order
          </button>
        </form>
      )}
    </section>
  );
}
