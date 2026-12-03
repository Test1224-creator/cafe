import Image, { type StaticImageData } from "next/image";
import gulberg from "../images/location1.webp";
import clifton from "../images/location2.webp";
import styles from "../styles/Locations.module.css";

type Location = {
  name: string;
  city: string;
  address: string;
  hours: string;
  image: StaticImageData;
  alt: string;
  position: string;
  maps: string;
};

const locations: Location[] = [
  {
    name: "Gulberg",
    city: "Lahore",
    address: "14-B, MM Alam Road, Gulberg III, Lahore",
    hours: "Mon–Thu 8:00–23:00 · Fri–Sun 8:00–01:00",
    image: gulberg,
    alt: "Brewora Gulberg: a peach corner café with arched black windows and bougainvillea",
    position: "center 35%",
    maps: "MM Alam Road, Gulberg III, Lahore",
  },
  {
    name: "Clifton",
    city: "Karachi",
    address: "Plot 7, Block 4, Clifton, Karachi",
    hours: "Daily 9:00–00:00 · Breakfast until 13:00",
    image: clifton,
    alt: "Brewora Clifton: a bright room with hanging plant lights and mustard tables",
    position: "center 30%",
    maps: "Block 4, Clifton, Karachi",
  },
];

export default function Locations() {
  return (
    <section id="contact" className={styles.section} aria-label="Our cafés">
      <div className={styles.frame}>
        {locations.map((l) => (
          <article key={l.name} className={styles.card}>
            <Image
              src={l.image}
              alt={l.alt}
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className={styles.image}
              style={{ objectPosition: l.position }}
            />
            <div className={styles.shade} aria-hidden />

            <p className={styles.city}>{l.city}</p>

            <div className={styles.body}>
              <h3 className={styles.name}>{l.name}</h3>
              <span className={styles.rule} aria-hidden />
              <p className={styles.meta}>{l.address}</p>
              <p className={styles.meta}>{l.hours}</p>
              <a
                className={styles.directions}
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.maps)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions <span aria-hidden>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
