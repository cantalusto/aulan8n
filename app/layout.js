import "./globals.css";

export const metadata = {
  title: "Bot de WhatsApp com IA — n8n + WAHA + Gemini",
  description:
    "Roteiro interativo da aula: construa um bot de WhatsApp com inteligência artificial, 100% gratuito, rodando na sua própria máquina com n8n, WAHA, Redis e Google Gemini.",
  openGraph: {
    title: "Bot de WhatsApp com IA — n8n + WAHA + Gemini",
    description:
      "Aprenda APIs, Webhooks, Docker e IA generativa construindo um bot de WhatsApp do zero.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#07070d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
