import type { Metadata } from "next";
import { Outfit, Bree_Serif, Allura, Roboto_Flex } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
});

const breeSerif = Bree_Serif({
  variable: "--font-bree",
  subsets: ["latin"],
  weight: "400",
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title:
    "Asistencia Inmediata - Central de Averías de la Marca - Garantía Real",
  description:
    "ELECTROREFRICLIMA – Reparación de Electrodomésticos, climatización y refrigeración en Tenerife. Transporte gratis y garantía de 1 año.",
  icons: {
    icon: [
      { url: "/seo/cropped-logo_11-32x32.png", sizes: "32x32" },
      { url: "/seo/cropped-logo_11-192x192.png", sizes: "192x192" },
    ],
    apple: "/seo/cropped-logo_11-180x180.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${robotoFlex.variable} ${breeSerif.variable} ${allura.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-800">
        {children}
      </body>
    </html>
  );
}
