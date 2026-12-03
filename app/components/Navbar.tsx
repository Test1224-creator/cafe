import Image from "next/image";
import Link from "next/link";
import logo from "../images/favicon.webp";
import styles from "../styles/Navbar.module.css";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <nav className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Brewora home">
          <Image src={logo} alt="Brewora" preload className={styles.logoImg} />
        </Link>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="#order" className={styles.orderBtn}>
          Order
        </Link>
      </nav>
    </header>
  );
}
