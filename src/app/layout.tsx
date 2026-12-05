import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Lora } from "next/font/google";
import "./globals.css";
import StarrySky from "@/components/StarrySky";
import Snowfall from "@/components/Snowfall";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const body = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: {
    default: "Adviento con Lucas · Un capítulo cada día hasta Navidad",
    template: "%s · Adviento con Lucas",
  },
  description:
    "Calendario de adviento con los 24 capítulos del Evangelio según San Lucas. Abre una puerta cada día del 1 al 24 de diciembre y llega a Navidad con una sorpresa.",
  keywords: ["adviento", "calendario de adviento", "Lucas", "Evangelio", "Navidad", "Biblia"],
  openGraph: {
    title: "Adviento con Lucas",
    description:
      "Un capítulo del Evangelio según San Lucas cada día, del 1 al 24 de diciembre. Abre una puerta cada día hasta Navidad.",
    type: "website",
    locale: "es",
  },
};

export const viewport: Viewport = {
  themeColor: "#090f28",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-dvh antialiased">
        <StarrySky />
        <Snowfall />
        {children}
      </body>
    </html>
  );
}
