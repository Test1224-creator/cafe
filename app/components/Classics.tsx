import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import croissant from "../images/classic1.webp";
import cinnamon from "../images/classic2.webp";
import muffin from "../images/classic3.webp";
import knot from "../images/classic4.webp";
import cookie from "../images/classic5.webp";
import almond from "../images/classic6.webp";
import styles from "../styles/Classics.module.css";

type Bake = {
  name: string;
  price: string;
  image: StaticImageData;
  /** width as % of its side column */
  width: string;
  /** push away from the outer edge, as % of the side column */
  offset: string;
  rotate: number;
};

const left: Bake[] = [
  { name: "Butter croissant", price: "$3.50", image: croissant, width: "56%", offset: "26%", rotate: -6 },
  { name: "Cinnamon roll", price: "$3.90", image: cinnamon, width: "58%", offset: "0%", rotate: 4 },
  { name: "Chocolate chip cookie", price: "$3.20", image: cookie, width: "46%", offset: "40%", rotate: -6 },
];

const right: Bake[] = [
  { name: "Blueberry muffin", price: "$3.80", image: muffin, width: "40%", offset: "18%", rotate: 6 },
  { name: "Cardamom knot", price: "$4.00", image: knot, width: "46%", offset: "0%", rotate: -4 },
  { name: "Almond croissant", price: "$4.20", image: almond, width: "54%", offset: "34%", rotate: 6 },
];

function BakeItem({ bake }: { bake: Bake }) {
  return (
    <figure
      className={styles.bake}
      style={
        {
          "--w": bake.width,
          "--offset": bake.offset,
          "--rotate": `${bake.rotate}deg`,
        } as CSSProperties
      }
    >
      <Image
        src={bake.image}
        alt={bake.name}
        sizes="(max-width: 768px) 30vw, 240px"
        className={styles.bakeImg}
      />
      <figcaption className={styles.label}>
        <span>{bake.name}</span>
        <span className={styles.labelPrice}>{bake.price}</span>
      </figcaption>
    </figure>
  );
}

export default function Classics() {
  return (
    <section id="classics" className={styles.section}>
      <div className={styles.stage}>
        <div className={`${styles.side} ${styles.sideLeft}`}>
          {left.map((b) => (
            <BakeItem key={b.name} bake={b} />
          ))}
        </div>
        <div className={`${styles.side} ${styles.sideRight}`}>
          {right.map((b) => (
            <BakeItem key={b.name} bake={b} />
          ))}
        </div>

        <div className={styles.text}>
          <p className={styles.eyebrow}>The classics</p>
          <h2 className={styles.title}>
            Fresh from
            <br />
            <em>the oven</em>
          </h2>
          <p className={styles.copy}>
            Six bakes that come out warm every morning, made to sit right next
            to your coffee.
          </p>
          <Link href="#menu" className={styles.link}>
            See what&apos;s baking <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
