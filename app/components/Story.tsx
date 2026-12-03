"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import tradition from "../images/story1.webp";
import patience from "../images/story2.webp";
import pressure from "../images/story3.webp";
import styles from "../styles/Story.module.css";

type Chapter = {
  numeral: string;
  title: string;
  line: string;
  image: StaticImageData;
  alt: string;
  position: string;
};

const chapters: Chapter[] = [
  {
    numeral: "I",
    title: "Tradition",
    line: "Brewed over hot sand, the way it's been done for centuries.",
    image: tradition,
    alt: "Copper pots of coffee brewing in hot sand over a fire",
    position: "60% center",
  },
  {
    numeral: "II",
    title: "Patience",
    line: "Hot water, a slow hand, and four minutes nobody rushes.",
    image: patience,
    alt: "A copper kettle pouring water into a ceramic pour-over dripper",
    position: "60% center",
  },
  {
    numeral: "III",
    title: "Pressure",
    line: "Nine bars, twenty-five seconds, one perfect shot.",
    image: pressure,
    alt: "Espresso pouring from a portafilter into a speckled cup",
    position: "70% center",
  },
];

/** seconds each chapter stays on screen */
const DURATION = 7;

export default function Story() {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];

  const next = () => setActive((i) => (i + 1) % chapters.length);

  return (
    <section id="story" className={styles.section}>
      <div className={styles.frame}>
        {chapters.map((c, i) => (
          <div
            key={c.title}
            className={`${styles.slide} ${i === active ? styles.slideActive : ""}`}
            aria-hidden={i !== active}
          >
            <Image
              src={c.image}
              alt={c.alt}
              fill
              sizes="100vw"
              className={styles.image}
              style={{ objectPosition: c.position }}
            />
          </div>
        ))}

        <div className={styles.shade} aria-hidden />

        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          Our craft · From bean to cup
        </p>

        <div key={active} className={styles.caption}>
          <span className={styles.numeral}>{chapter.numeral}</span>
          <p className={styles.line}>{chapter.line}</p>
        </div>

        {/* progress bar: the active fill's animationend moves to the next chapter */}
        <div className={styles.progress} role="tablist" aria-label="Story chapters">
          {chapters.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.step} ${i === active ? styles.stepActive : ""} ${i < active ? styles.stepDone : ""}`}
              onClick={() => setActive(i)}
            >
              <span className={styles.track}>
                {i === active && (
                  <span
                    key={active}
                    className={styles.fill}
                    style={{ animationDuration: `${DURATION}s` }}
                    onAnimationEnd={next}
                  />
                )}
              </span>
              <span className={styles.stepLabel}>
                {c.numeral} · {c.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
