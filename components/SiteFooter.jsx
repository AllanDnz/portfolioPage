import { profile } from "@/data/portfolio";
import styles from "./SiteFooter.module.scss";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span>{profile.name}</span>
    </footer>
  );
}
