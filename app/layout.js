import "./globals.css";

export const metadata = { title: "Em Construção | Tabnews" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
