import Container from "./Container"
import Link from "next/link"
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-neutral-200">
      <Container className="py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo-itlogika.png" alt="IT-LOGIKA" className="h-9 w-auto" />
          </div>
          <p className="mt-3 text-neutral-600">Partner Comarch — wdrożenia, integracje i automatyzacja procesów. Od 12 lat partner, a nasze doświadczenie z systemami sięga znacznie dalej.</p>
          <div className="mt-3 text-neutral-600">
            IT-LOGIKA Sp. z o.o.<br/>
            al. Piłsudskiego 16, 33‑200 Dąbrowa Tarnowska<br/>
            <a className="underline" href="https://maps.google.com/?q=Pi%C5%82sudskiego%2016%2C%20D%C4%85browa%20Tarnowska" target="_blank" rel="noopener">Zobacz na mapie</a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Oferta</h4>
          <ul className="space-y-2">
            <li><Link prefetch href="/oferta/comarch-xl">Comarch ERP XL</Link></li>
            <li><Link prefetch href="/oferta/comarch-optima">Comarch ERP Optima</Link></li>
            <li><Link prefetch href="/oferta/comarch-esklep">Comarch e‑Sklep</Link></li>
            <li><Link prefetch href="/oferta/wms">Comarch WMS</Link></li>
            <li><Link prefetch href="/oferta/bpm">BPM (DMS)</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Kontakt</h4>
          <p className="text-neutral-600">Napisz do nas: <a className="underline" href="mailto:biuro@it-logika.pl">biuro@it-logika.pl</a></p>
          <p className="text-neutral-600">Zadzwoń: <a className="underline" href="tel:+48111222333">+48 111 222 333</a></p>
          <div className="mt-4">
            <Link prefetch href="/kontakt" className="btn-primary">Umów rozmowę</Link>
          </div>
        </div>
      </Container>
      <div className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} IT-LOGIKA. Wszystkie prawa zastrzeżone.
      </div>
    </footer>
  )
}
