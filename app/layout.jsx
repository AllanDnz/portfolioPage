import "./globals.css";

export const metadata = {
  title: "Allan Cristhian | Desenvolvedor Full Stack e Android",
  description:
    "Portfólio de Allan Cristhian, desenvolvedor full stack e estagiário na Phoebus, com experiência em Android, Kotlin, Jetpack Compose e Spring Boot.",
  openGraph: {
    title: "Allan Cristhian | Desenvolvedor Full Stack e Android",
    description:
      "Desenvolvedor full stack e Android, com experiência em Kotlin, Jetpack Compose, APIs REST e produtos financeiros.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
