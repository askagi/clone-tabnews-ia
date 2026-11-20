import "./globals.css";

export const metadata = {
  title: "Bem-Estar Diário",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
