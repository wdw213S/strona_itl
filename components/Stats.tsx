import Container from "./Container"
const items = [
  { value: "12 lat", label: "partner Comarch" },
  { value: "97%", label: "projektów w terminie (SLA)" },
  { value: "3.2 mies.", label: "średni time‑to‑value" },
  { value: "9.3/10", label: "NPS wsparcia" },
]
export default function Stats() {
  return (
    <section>
      <Container className="py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((it) => (
            <div key={it.label} className="card text-center">
              <div className="text-3xl font-bold">{it.value}</div>
              <div className="mt-1 text-sm text-neutral-600">{it.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
