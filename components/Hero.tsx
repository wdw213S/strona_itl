import Container from "./Container"
import Link from "next/link"
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-50 to-white" />
      <Container className="py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="badge">Partner Comarch • ERP • Integracje • Automatyzacje</span>
          <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
            Wdrażamy systemy ERP, które <span className="text-primary-700">upraszczają pracę i przyspieszają sprzedaż</span>
          </h1>
          <p className="mt-5 text-lg text-neutral-700">
            IT-LOGIKA wdraża i integruje systemy Comarch (XL, Optima, e‑Sklep, WMS, BPM, HRM, BI, KSeF, TNA), a także tworzy dodatki i automatyzacje dopasowane do Twoich procesów.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link prefetch href="/oferta" className="btn-primary">Zobacz ofertę</Link>
            <Link prefetch href="/kontakt" className="btn-ghost">Bezpłatna konsultacja</Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
