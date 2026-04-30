import "./globals.css";

export const metadata = {
  title: "Allan Cristhian | Desenvolvedor Full Stack Jr.",
  description:
    "Portfólio de Allan Cristhian, desenvolvedor full stack júnior com experiência em Java, Spring Boot, SQL, APIs e produtos financeiros.",
  openGraph: {
    title: "Allan Cristhian | Desenvolvedor Full Stack Jr.",
    description:
      "Desenvolvedor full stack com foco em qualidade, APIs, dados e produtos financeiros.",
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
