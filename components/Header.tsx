import Link from "next/link"
import Container from "./Container"
import Logo from "./Logo"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 ring-1 ring-neutral-200">
      <div className="w-full bg-primary-600 text-white text-xs py-1 text-center">
        Partner Comarch od 12 lat — doświadczenie z ich systemami znacznie dłużej
      </div>
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-6">
          <Link prefetch href="/oferta" className="hover:opacity-80">Oferta</Link>
          <a href="#dlaczego" className="hover:opacity-80">Dlaczego my</a>
          <a href="#case" className="hover:opacity-80">Case studies</a>
          <Link prefetch href="/kontakt" className="btn-ghost">Kontakt</Link>
          <Link prefetch href="/oferta/comarch-xl" className="btn-primary">Bezpłatna konsultacja</Link>
        </nav>
      </Container>
    </header>
  )
}
