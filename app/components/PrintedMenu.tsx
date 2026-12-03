"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import espressoImg from "../images/daily1.webp";
import icedImg from "../images/daily3.webp";
import sweetImg from "../images/daily4.webp";
import styles from "../styles/PrintedMenu.module.css";

type Item = {
  name: string;
  price: string;
  description: string;
  notes: string[];
  badge?: string;
  soldOut?: boolean;
};

type Category = {
  title: string;
  aside: string;
  caption: string;
  image: StaticImageData;
  alt: string;
  items: Item[];
};

const categories: Category[] = [
  {
    title: "Espresso bar",
    aside: "Served hot",
    caption: "House blend · Brazil & Ethiopia · roasted every Monday",
    image: espressoImg,
    alt: "An espresso and a latte with leaf art on a sunlit table",
    items: [
      {
        name: "Espresso",
        price: "3.00",
        description: "Our house blend, pulled short. Chocolate, cherry, a long finish.",
        notes: ["Double shot"],
      },
      {
        name: "Cappuccino",
        price: "4.20",
        description: "Thick foam and a dusting of cocoa if you ask nicely.",
        notes: ["Dairy", "Oat available"],
      },
      {
        name: "Honey lavender latte",
        price: "5.20",
        description: "Wildflower honey and a hint of lavender. Calm in a cup.",
        notes: ["Dairy"],
        badge: "Seasonal",
      },
      {
        name: "Ethiopia pour-over",
        price: "5.50",
        description: "Single origin from Yirgacheffe, brewed by hand. Floral and bright.",
        notes: ["Black", "10 min"],
        badge: "Sold out today",
        soldOut: true,
      },
    ],
  },
  {
    title: "Cold & iced",
    aside: "Over clear ice",
    caption: "Cold brew steeped 18 hours · ice made in-house",
    image: icedImg,
    alt: "An iced latte, an iced mocha and a bottle of cold brew",
    items: [
      {
        name: "Cold brew",
        price: "4.50",
        description: "Steeped for eighteen hours. Smooth, low acid, dangerously easy.",
        notes: ["Black"],
      },
      {
        name: "Iced latte",
        price: "4.80",
        description: "Double espresso over clear ice and cold milk.",
        notes: ["Dairy", "Oat available"],
      },
      {
        name: "Iced mocha",
        price: "5.20",
        description: "Dark chocolate, espresso and milk, stirred cold.",
        notes: ["Dairy"],
        badge: "New",
      },
      {
        name: "Vanilla cream cold brew",
        price: "5.60",
        description: "Cold brew topped with a float of sweet vanilla cream.",
        notes: ["Dairy"],
        badge: "Fan favourite",
      },
    ],
  },
  {
    title: "Something sweet",
    aside: "Per slice",
    caption: "Baked here every morning · until it's gone",
    image: sweetImg,
    alt: "Tiramisu and cheesecake beside a pour-over coffee",
    items: [
      {
        name: "Tiramisu",
        price: "6.50",
        description: "Soaked in our espresso, finished with bitter cocoa.",
        notes: ["Dairy", "Egg", "Gluten"],
      },
      {
        name: "Basque cheesecake",
        price: "6.00",
        description: "Burnt on top, soft in the middle, as it should be.",
        notes: ["Dairy", "Egg"],
        badge: "Weekends",
      },
      {
        name: "Almond croissant",
        price: "4.20",
        description: "Twice baked with frangipane and toasted almonds.",
        notes: ["Dairy", "Nuts", "Gluten"],
      },
      {
        name: "Cinnamon roll",
        price: "3.90",
        description: "Brown butter, cinnamon and a thin vanilla glaze.",
        notes: ["Dairy", "Gluten"],
      },
    ],
  },
];


export default function PrintedMenu() {
  const [active, setActive] = useState(0);
  const category = categories[active];

  return (
    <section id="menu" className={styles.section}>
      <div className={styles.panel}>
        {/* ---------- Tabs ---------- */}
        <div className={styles.tabs} role="tablist" aria-label="Menu categories">
          {categories.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.tab} ${i === active ? styles.tabActive : ""}`}
              onClick={() => setActive(i)}
            >
              <span className={styles.tabNum}>0{i + 1}</span>
              {c.title}
              <sup className={styles.tabCount}>{c.items.length}</sup>
            </button>
          ))}
        </div>

        {/* ---------- Panel ---------- */}
        <div className={styles.content} role="tabpanel">
          <figure key={`img-${active}`} className={styles.figure}>
            <div className={styles.arch}>
              <Image
                src={category.image}
                alt={category.alt}
                fill
                sizes="(max-width: 900px) 90vw, 420px"
                className={styles.archImg}
              />
            </div>
            <figcaption className={styles.caption}>{category.caption}</figcaption>
          </figure>

          <div className={styles.listWrap}>
            <div className={styles.listHead}>
              <span>{category.title}</span>
              <span>{category.aside}</span>
            </div>
            <ul key={`list-${active}`} className={styles.list}>
              {category.items.map((item, i) => (
                <li
                  key={item.name}
                  className={`${styles.item} ${item.soldOut ? styles.soldOut : ""}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className={styles.itemNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div className={styles.itemBody}>
                    <div className={styles.line}>
                      <span className={styles.name}>{item.name}</span>
                      {item.badge && (
                        <span className={styles.badge}>{item.badge}</span>
                      )}
                      <span className={styles.leader} aria-hidden />
                      <span className={styles.price}>
                        <span className={styles.currency}>$</span>
                        {item.price}
                      </span>
                    </div>
                    <p className={styles.description}>{item.description}</p>
                    <p className={styles.notes}>{item.notes.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Link href="#order" className={styles.primary}>
                Order for pickup <span aria-hidden>→</span>
              </Link>
              <p className={styles.footnote}>
                Milk swaps are free · ask us about anything at the bar
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
