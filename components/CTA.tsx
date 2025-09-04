import Container from "./Container"
import Link from "next/link"
export default function CTA() {
  return (
    <section className="py-16">
      <Container>
        <div className="card flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold">Porozmawiaj z konsultantem IT-LOGIKA</h3>
            <p className="text-neutral-600 mt-2">Krótka rozmowa, bez zobowiązań – sprawdzimy, jak najszybciej osiągnąć efekt.</p>
          </div>
          <div className="flex gap-3">
            <Link prefetch href="/kontakt" className="btn-primary">Umów spotkanie</Link>
            <a className="btn-ghost" href="mailto:biuro@it-logika.pl">Napisz e‑mail</a>
          </div>
        </div>
      </Container>
    </section>
  )
}
