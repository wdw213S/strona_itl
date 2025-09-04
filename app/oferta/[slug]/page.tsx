import Container from "@/components/Container"
import CTA from "@/components/CTA"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { SERVICES } from "@/data/services"
import Image from "next/image"

export const dynamic = 'error'
export const revalidate = 86400
export const dynamicParams = false

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const s = SERVICES.find(x => x.slug === params.slug)
  if (!s) return {}
  return { title: `${s.name} — wdrożenia i integracje`, description: s.short }
}

export default function ServicePage({ params }: Props) {
  const s = SERVICES.find(x => x.slug === params.slug)
  if (!s) notFound()

  return (
    <>
      <section className="bg-neutral-50">
        <Container className="py-14">
          <div className="badge mb-4">Oferta</div>
          {s!.icon && <Image src={s!.icon} alt="" width={36} height={36} />}
          <h1 className="text-3xl font-semibold mt-2">{s!.name}</h1>
          <p className="text-neutral-700 mt-3 max-w-2xl">{s!.short}</p>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h2 className="font-semibold text-xl">Co zyskasz</h2>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {s!.benefits.map((b) => (<li key={b} className="card">{b}</li>))}
              </ul>

              <h2 className="font-semibold text-xl mt-10">Jak pracujemy</h2>
              <ol className="mt-4 space-y-3 text-neutral-700">
                <li><strong>1. Analiza procesów</strong> — warsztaty z właścicielami procesu i IT.</li>
                <li><strong>2. Architektura i plan</strong> — zakres, ryzyka i harmonogram.</li>
                <li><strong>3. Wdrożenie i testy</strong> — sprinty, demo, UAT i szkolenia.</li>
                <li><strong>4. Start i wsparcie</strong> — SLA, monitoring, ciągłe ulepszenia.</li>
              </ol>
            </div>
            <aside className="space-y-3">
              <div className="card">
                <h3 className="font-semibold">W skrócie</h3>
                <ul className="mt-2 list-disc ml-5 text-neutral-700">
                  {s!.bullets.map((b) => (<li key={b}>{b}</li>))}
                </ul>
              </div>
              <div className="card">
                <h3 className="font-semibold">Porozmawiajmy</h3>
                <p className="text-neutral-700 mt-2">Dobierzemy zakres i wariant wdrożenia do Twoich procesów.</p>
                <a href="/kontakt" className="btn-primary mt-4 inline-block">Umów konsultację</a>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          {s!.faqs && s!.faqs.length > 0 && (
            <div className="mt-4">
              <h2 className="font-semibold text-xl">Najczęstsze pytania</h2>
              <div className="mt-3 grid md:grid-cols-2 gap-4">
                {s!.faqs!.map(f => (
                  <div key={f.q} className="card">
                    <div className="font-medium">{f.q}</div>
                    <p className="text-neutral-700 mt-1">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {s!.seo && (
            <div className="mt-8 text-neutral-700 leading-relaxed">
              <h2 className="font-semibold text-xl">Dlaczego my</h2>
              <p className="mt-2">{s!.seo}</p>
            </div>
          )}
        </Container>
      </section>

      <CTA />
    </>
  )
}
