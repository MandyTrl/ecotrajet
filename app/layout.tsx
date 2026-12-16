import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { AppProviders } from "./utils/Context/index";
import { Navbar } from "./components/Navbar/Navbar";
import { Footer } from "./components/UI/Footer";
import { themeScript } from "./utils/theme";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-montserrat",
});

const title = "Comparez l'empreinte carbone de vos voyages";
const description =
  "Trouvez l'option de voyage la plus écologique en comparant l'empreinte carbone de différents moyens de transport.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "website",
    url: "https://ecotrajet-mt.vercel.app/",
    title,
    description,
    siteName: "Ecotrajet",
    images: [
      {
        url: "https://ecotrajet-mt.vercel.app/logo.svg",
        width: 250,
        height: 250,
        alt: "Aperçu d'ecotrajet",
      },
    ],
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the inline script adds `.dark` before React hydrates
    <html
      lang="fr"
      className={montserrat.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <AppProviders>
          <Navbar />

          <main className="container-page py-6 lg:py-12">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
