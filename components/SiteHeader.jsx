import { navigationItems, profile } from "@/data/portfolio";
import styles from "./SiteHeader.module.scss";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Voltar ao início">
        <span className={styles.brandMark}>{profile.initials}</span>
        <span>{profile.name}</span>
      </a>

      <nav className={styles.nav} aria-label="Navegação principal">
        {navigationItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
