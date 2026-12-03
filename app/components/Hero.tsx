"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import splash from "../images/hero-section.png.png";
import pour from "../images/herosection2.png";
import iced from "../images/herosection3.png";
import styles from "../styles/Hero.module.css";

type Slide = {
  word: string;
  label: string;
  image: StaticImageData;
  alt: string;
  left: [string, string];
  right: [string, string];
};

const slides: Slide[] = [
  {
    word: "BREWED",
    label: "Brewed",
    image: splash,
    alt: "A ceramic mug tipping over as coffee splashes out",
    left: ["Roasted in small batches", "every week, never stale"],
    right: ["Single origin beans,", "ground to order"],
  },
  {
    word: "POURED",
    label: "Poured",
    image: pour,
    alt: "Fresh coffee pouring into a speckled ceramic cup",
    left: ["Pulled slow by baristas", "who care about the crema"],
    right: ["Rich, bold espresso,", "served the moment it's ready"],
  },
  {
    word: "CHILLED",
    label: "Chilled",
    image: iced,
    alt: "Milk swirling into a tall glass of iced coffee",
    left: ["Cold brew steeped", "for eighteen hours"],
    right: ["Fresh milk, clear ice,", "made for warm afternoons"],
  },
];

const DURATION = 6000;

function formatTime(d: Date) {
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

// Live clock: ticks on the client, renders empty on the server
function subscribeClock(onChange: () => void) {
  const id = setInterval(onChange, 15000);
  return () => clearInterval(id);
}
const getClock = () => formatTime(new Date());
const getServerClock = () => "";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const time = useSyncExternalStore(subscribeClock, getClock, getServerClock);
  const startRef = useRef(0);

  // Auto-advance slides and drive the timeline progress
  useEffect(() => {
    startRef.current = performance.now();
    let frame: number;
    const tick = (t: number) => {
      const elapsed = t - startRef.current;
      if (elapsed >= DURATION) {
        setActive((i) => (i + 1) % slides.length);
        setProgress(0);
        return;
      }
      setProgress(elapsed / DURATION);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const goTo = (i: number) => {
    setProgress(0);
    setActive(i);
  };

  const head = ((active + progress) / slides.length) * 100;
  const slide = slides[active];

  return (
    <section className={styles.hero} aria-roledescription="carousel">
      <div className={styles.stage}>
        {slides.map((s, i) => (
          <div
            key={s.word}
            className={`${styles.slide} ${i === active ? styles.active : ""}`}
            aria-hidden={i !== active}
          >
            <h1 className={styles.word}>{s.word}</h1>
            <div className={styles.imageWrap}>
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(max-width: 768px) 100vw, 70vw"
                preload={i === 0}
                className={styles.image}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.captions}>
        <p key={`l-${active}`} className={`${styles.caption} ${styles.fade}`}>
          {slide.left[0]}
          <br />
          {slide.left[1]}
        </p>
        <Link href="#menu" className={styles.menuLink}>
          The Menu <span aria-hidden>→</span>
        </Link>
        <p
          key={`r-${active}`}
          className={`${styles.caption} ${styles.captionRight} ${styles.fade}`}
        >
          {slide.right[0]}
          <br />
          {slide.right[1]}
        </p>
      </div>

      <div className={styles.clock}>
        <span className={styles.clockLabel}>Now</span>
        <span className={styles.clockTime}>{time || " "}</span>
        <span className={styles.clockNote}>Open daily · 7:00 – 22:00</span>
      </div>

      <div className={styles.timeline}>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${head}%` }} />
          <span className={styles.head} style={{ left: `${head}%` }} />
          {slides.map((s, i) => {
            const pos = (i / slides.length) * 100;
            return (
              <button
                key={s.word}
                type="button"
                onClick={() => goTo(i)}
                className={`${styles.stop} ${i <= active ? styles.stopDone : ""}`}
                style={{ left: `${pos}%` }}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
                aria-current={i === active}
              >
                <span className={styles.dot} />
                <span className={styles.stopLabel}>
                  0{i + 1} · {s.label}
                </span>
              </button>
            );
          })}
          <span className={styles.stop} style={{ left: "100%" }} aria-hidden>
            <span className={styles.dot} />
            <span className={styles.stopLabel}>Again</span>
          </span>
        </div>
      </div>
    </section>
  );
}
