import "./globals.css";

const SITE_URL = "https://questoes-para-concurso-de-ti.vercel.app";
const SITE_TITLE = "InfoConcurso PI — Técnico de Informática (COPESE/UFPI)";
const SITE_DESCRIPTION =
  "Plataforma de estudos para o Concurso Unificado do Piauí: questões comentadas, quiz e flashcards para Técnico de Informática.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: "InfoConcurso PI",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "InfoConcurso PI",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
