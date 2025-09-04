import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin-ext"] })
export const revalidate = 86400

export const metadata: Metadata = {
  title: { default: "IT-LOGIKA — Partner Comarch: wdrożenia, integracje, automatyzacje", template: "%s — IT-LOGIKA" },
  description: "Wdrożenia i integracje systemów Comarch (XL, Optima, e‑Sklep, WMS, BPM, HRM, BI, KSeF, TNA). On‑premise i w zdalnej serwerowni.",
  robots: { index: true, follow: true }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={inter.className}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          // @ts-ignore
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "IT-LOGIKA",
            "url": "https://www.twojadomena.pl",
            "logo": "https://www.twojadomena.pl/logo.png",
            "address": {"@type":"PostalAddress","streetAddress":"al. Piłsudskiego 16","addressLocality":"Dąbrowa Tarnowska","postalCode":"33-200","addressCountry":"PL"}
          }) }}
        />
      </body>
    </html>
  )
}
