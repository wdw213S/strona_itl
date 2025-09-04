import Container from "@/components/Container"
export const dynamic = 'error'
export const revalidate = 86400
export const metadata = { title: "Kontakt", description: "Skontaktuj się z IT-LOGIKA — Partner Comarch." }
export default function KontaktPage() {
  return (
    <section className="py-16">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-semibold">Kontakt</h1>
        <p className="text-neutral-700 mt-2">Opisz krótko swój proces lub problem. Odezwiemy się w ciągu 1 dnia roboczego.</p>
        <form className="mt-8 grid gap-4" action="mailto:biuro@it-logika.pl" method="post" encType="text/plain">
          <input className="card" name="Imię i nazwisko" placeholder="Imię i nazwisko" required />
          <input className="card" name="E-mail" type="email" placeholder="E-mail" required />
          <input className="card" name="Telefon" type="tel" placeholder="Telefon" />
          <textarea className="card min-h-[140px]" name="Wiadomość" placeholder="Opisz potrzeby, systemy, integracje..." required />
          <button className="btn-primary w-fit" type="submit">Wyślij</button>
          <p className="text-xs text-neutral-500">Klikając „Wyślij” wyrażasz zgodę na kontakt w sprawie oferty.</p>
        </form>
      </Container>
    </section>
  )
}
