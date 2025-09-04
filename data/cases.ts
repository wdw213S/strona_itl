export type Case = { slug: string; title: string; industry: string; stack: string[]; gains: string[]; }
export const CASES: Case[] = [
  { slug: "produkcja-mes-xl", title: "Produkcja: XL + MES + WMS", industry: "Produkcja", stack: ["Comarch XL","MES","WMS"], gains: ["-20% czasu cyklu","+15% terminowości","Śledzenie partii i jakości"] },
  { slug: "handel-optima-esklep", title: "Handel: Optima + e‑Sklep", industry: "Handel", stack: ["Optima","e‑Sklep"], gains: ["+17% rotacji","Automatyzacja zamówień","Integracja marketplace"] },
  { slug: "finanse-bpm-ksef", title: "Finanse: BPM + KSeF", industry: "Finanse", stack: ["BPM","KSeF"], gains: ["-60% czasu księgowania","Pełna zgodność","Widoczność statusów"] }
]
