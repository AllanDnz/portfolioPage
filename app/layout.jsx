import "./globals.css";

export const metadata = {
  title: "Allan Cristhian | Junior Software Developer",
  description:
    "Portfolio de Allan Cristhian, desenvolvedor junior full stack com experiencia em Java, Spring Boot, SQL, APIs e produtos financeiros.",
  openGraph: {
    title: "Allan Cristhian | Junior Software Developer",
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
