import "./globals.css";

export const metadata = {
  title: "InfoConcurso PI — Técnico de Informática (COPESE/UFPI)",
  description:
    "Plataforma de estudos para o Concurso Unificado do Piauí: questões comentadas, quiz e flashcards para Técnico de Informática.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
