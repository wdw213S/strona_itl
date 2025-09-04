import Link from "next/link"
import Image from "next/image"
export default function ServiceCard({ href, title, desc, icon }: { href: string; title: string; desc: string; icon?: string }) {
  return (
    <Link prefetch href={href} className="card block hover:shadow-md transition-shadow">
      {icon && <div className="mb-3"><Image src={icon} alt="" width={32} height={32} /></div>}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-neutral-600">{desc}</p>
      <span className="mt-4 inline-block text-sm text-primary-700 underline">Dowiedz się więcej →</span>
    </Link>
  )
}
