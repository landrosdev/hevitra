import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LanguageProvider } from "../context/LanguageContext"
import WhatsAppFloat from "../components/WhatsAppFloat"

import localFont from "next/font/local"

// Configuration de mes polices
const fontTitle = localFont({
    src: "./fonts/Roboto-Bold.ttf",
    variable: "--font-title",
})

const fontText = localFont({
    src: "./fonts/Roboto-Regular.ttf",
    variable: "--font-text",
})

export const metadata: Metadata = {
  title: "Hevitra | Assistant documentaire",
  description:
    "Hevitra, assistant documentaire de démonstration : posez une question sur un PDF et lisez la réponse avec les passages sources surlignés.",
  icons: {
    icon: "/images/ico.png", // Chemin vers votre image placée dans le dossier public/
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className={` ${fontTitle.variable} ${fontText.variable} min-h-full flex flex-col`}>
        <LanguageProvider>
          <Header />
            <main className="flex-1 flex flex-col ">{children}</main>
          <Footer />
        </LanguageProvider>
        <WhatsAppFloat/>
      </body>
    </html>
  );
}