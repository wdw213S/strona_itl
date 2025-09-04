import Hero from "@/components/Hero"
import Stats from "@/components/Stats"
import Container from "@/components/Container"
import ServiceCard from "@/components/ServiceCard"
import CTA from "@/components/CTA"
import Link from "next/link"
import Image from "next/image"
import { visibleServices } from "@/data/services"
import { CASES } from "@/data/cases"

export const dynamic = 'error'
export const revalidate = 86400

export default function Page() {
  return (
    <>
      <Hero />
      <div className="container mt-8">
        <Image src="/img/hero-erp.png" alt="IT-LOGIKA — wdrożenia ERP" width={1200} height={480} priority className="rounded-2xl border border-neutral-200" />
      </div>
      <Stats />

      <section id="oferta" className="py-16">
        <Container>
          <h2 className="text-3xl font-semibold">Oferta</h2>
          <p className="text-neutral-700 mt-2 max-w-2xl">
            Wdrażamy, integrujemy i automatyzujemy systemy Comarch. Prosty język, jasne etapy, szybki efekt.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((s) => (
              <ServiceCard key={s.slug} href={`/oferta/${s.slug}`} title={s.name} desc={s.short} icon={s.icon} />
            ))}
          </div>
          <div className="mt-6">
            <Link prefetch href="/oferta" className="underline text-primary-700">Zobacz całą ofertę →</Link>
          </div>
        </Container>
      </section>

      <section id="dlaczego" className="py-16 bg-neutral-50">
        <Container>
          <h2 className="text-3xl font-semibold">Dlaczego IT-LOGIKA</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="card"><h3 className="font-semibold">Procesy ponad funkcje</h3><p className="mt-2 text-neutral-600">Najpierw rozumiemy proces. Potem dobieramy moduły i automatyzacje.</p></div>
            <div className="card"><h3 className="font-semibold">Integracje bez niespodzianek</h3><p className="mt-2 text-neutral-600">Architektura, testy i monitoring kolejek — stabilne działanie od pierwszego dnia.</p></div>
            <div className="card"><h3 className="font-semibold">Wyniki, które widać</h3><p className="mt-2 text-neutral-600">Kokpity KPI dla zarządu. Mniej klikania, więcej wyniku.</p></div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <h2 className="text-3xl font-semibold">Jak wdrażamy</h2>
          <p className="mt-2 text-neutral-700 max-w-3xl">Lokalnie w Twojej infrastrukturze lub w zdalnej serwerowni — na maszynach wirtualnych dopasowanych do systemu i obciążenia.</p>
          <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <li className="card">On‑premise u klienta (sieć, AD, kopie zapasowe)</li>
            <li className="card">Zdalna serwerownia (VM pod ERP, elastyczne zasoby)</li>
            <li className="card">Monitoring, backup, SLA i szybkie wsparcie</li>
          </ul>
        </Container>
      </section>

      <section id="case" className="py-16">
        <Container>
          <h2 className="text-3xl font-semibold">Case studies</h2>
          <p className="text-neutral-700 mt-2">Poniżej przykłady efektów, które najczęściej dostarczamy.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {CASES.map(c => (
              <div key={c.slug} className="card">
                <div className="text-sm badge">{c.industry}</div>
                <h3 className="mt-3 font-semibold">{c.title}</h3>
                <ul className="mt-2 list-disc ml-5 text-neutral-700">
                  {c.gains.map(g => <li key={g}>{g}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  )
}
