"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import espresso from "../images/daily1.webp";
import pastries from "../images/daily2.webp";
import iced from "../images/daily3.webp";
import desserts from "../images/daily4.webp";
import styles from "../styles/DailyMenu.module.css";

type Slot = {
  time: string;
  /** minutes since midnight when this slot starts */
  start: number;
  tagline: string;
  image: StaticImageData;
  alt: string;
  items: { name: string; price: string }[];
};

const slots: Slot[] = [
  {
    time: "7:00",
    start: 7 * 60,
    tagline: "Steam, crema and the first quiet cup of the day.",
    image: espresso,
    alt: "An espresso and a latte with leaf art on a sunlit wooden table",
    items: [
      { name: "Espresso", price: "$3.00" },
      { name: "Cappuccino", price: "$4.20" },
      { name: "Flat white", price: "$4.50" },
    ],
  },
  {
    time: "9:30",
    start: 9 * 60 + 30,
    tagline: "Flaky layers, warm butter and a latte on the side.",
    image: pastries,
    alt: "Croissants, almond croissants and a cinnamon roll on a wooden board",
    items: [
      { name: "Butter croissant", price: "$3.50" },
      { name: "Almond croissant", price: "$4.20" },
      { name: "Cinnamon roll", price: "$3.90" },
    ],
  },
  {
    time: "13:00",
    start: 13 * 60,
    tagline: "Cold brew, clear ice and sunlight through the glass.",
    image: iced,
    alt: "An iced latte, an iced mocha and a bottle of cold brew",
    items: [
      { name: "Iced latte", price: "$4.80" },
      { name: "Cold brew", price: "$4.50" },
      { name: "Iced mocha", price: "$5.20" },
    ],
  },
  {
    time: "17:00",
    start: 17 * 60,
    tagline: "Slow pour-overs and something sweet to end the day.",
    image: desserts,
    alt: "Tiramisu and cheesecake beside a pour-over coffee",
    items: [
      { name: "Tiramisu", price: "$6.50" },
      { name: "Basque cheesecake", price: "$6.00" },
      { name: "Pour-over", price: "$5.00" },
    ],
  },
];

const CLOSE = 22 * 60;

// Minutes since midnight, ticking on the client; -1 on the server
function subscribeMinutes(onChange: () => void) {
  const id = setInterval(onChange, 30000);
  return () => clearInterval(id);
}
const getMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};
const getServerMinutes = () => -1;

function currentSlot(minutes: number) {
  if (minutes < slots[0].start || minutes >= CLOSE) return -1;
  let idx = 0;
  slots.forEach((s, i) => {
    if (minutes >= s.start) idx = i;
  });
  return idx;
}

function statusFor(i: number, minutes: number) {
  if (minutes < 0) return null;
  const active = currentSlot(minutes);
  if (active === -1) return minutes >= CLOSE ? "Closed" : "Soon";
  if (i === active) return "Now";
  return i < active ? "Served" : "Soon";
}

export default function DailyMenu() {
  const trackRef = useRef<HTMLDivElement>(null);
  const minutes = useSyncExternalStore(
    subscribeMinutes,
    getMinutes,
    getServerMinutes,
  );
  const active = currentSlot(minutes);

  const scrollToCard = (idx: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const card = cards[Math.max(0, Math.min(cards.length - 1, idx))];
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior,
    });
  };

  // Index of the card closest to the middle of the track
  const centeredCard = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((el, i) => {
      const c = el as HTMLElement;
      const dist = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  };

  // Open on the card for the current time of day
  useEffect(() => {
    const idx = currentSlot(getMinutes());
    scrollToCard(idx === -1 ? 0 : idx, "instant");
  }, []);

  const scrollByCard = (dir: 1 | -1) => scrollToCard(centeredCard() + dir);

  return (
    <section id="today" className={styles.section}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>The day at Brewora</p>
          <h2 className={styles.title}>From first pour to last slice</h2>
        </div>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
          >
            ←
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scrollByCard(1)}
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>

      <div ref={trackRef} className={styles.track}>
        {slots.map((slot, i) => {
          const status = statusFor(i, minutes);
          return (
            <article
              key={slot.time}
              className={`${styles.card} ${i === active ? styles.current : ""}`}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={slot.image}
                  alt={slot.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 440px"
                  className={styles.image}
                />
              </div>

              <div className={styles.body}>
                <div className={styles.top}>
                  <span className={styles.time}>{slot.time}</span>
                  {status && (
                    <span
                      className={`${styles.badge} ${status === "Now" ? styles.badgeNow : ""}`}
                    >
                      {status}
                    </span>
                  )}
                </div>
                <p className={styles.tagline}>{slot.tagline}</p>

                <ul className={styles.items}>
                  {slot.items.map((item) => (
                    <li key={item.name} className={styles.item}>
                      <span>{item.name}</span>
                      <span>{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
