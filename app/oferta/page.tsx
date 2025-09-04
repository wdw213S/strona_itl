import Container from "@/components/Container"
import ServiceCard from "@/components/ServiceCard"
import { visibleServices } from "@/data/services"

export const dynamic = 'error'
export const revalidate = 86400

export const metadata = {
  title: "Oferta",
  description: "Wdrożenia, integracje i automatyzacje systemów Comarch oraz programowanie dodatków."
}

export default function OfertaPage() {
  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Oferta IT-LOGIKA</h1>
        <p className="text-neutral-700 mt-2 max-w-2xl">Wybierz obszar, który chcesz usprawnić — dopasujemy zakres i model wdrożenia.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((s) => (
            <ServiceCard key={s.slug} href={`/oferta/${s.slug}`} title={s.name} desc={s.short} icon={s.icon} />
          ))}
        </div>
      </Container>
    </section>
  )
}
