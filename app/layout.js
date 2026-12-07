import "./globals.css";

export const metadata = {
  title: "Minha Loja",
  description: "E-commerce de loja única - projeto de Programação Web",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}