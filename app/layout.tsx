import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Watermark from "../components/Watermark";

export const metadata: Metadata = {
  title: "Hevitra | Assistant documentaire",
  description:
    "Hevitra, assistant documentaire de démonstration : posez une question sur un PDF et lisez la réponse avec les passages sources surlignés.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Watermark />
        <div className="relative z-10 flex-1 flex flex-col">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
