import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer>
      <span>{profile.name}</span>
      <span>Portfolio pronto para GitHub Pages ou Vercel.</span>
    </footer>
  );
}
