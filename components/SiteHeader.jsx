import { navigationItems, profile } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Voltar ao inicio">
        <span className="brand-mark">{profile.initials}</span>
        <span>{profile.name}</span>
      </a>

      <nav className="site-nav" aria-label="Navegacao principal">
        {navigationItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
