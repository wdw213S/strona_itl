import Image from "next/image"
import Link from "next/link"
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`} aria-label="IT-LOGIKA — strona główna">
      <Image src="/logo-itlogika.png" alt="IT-LOGIKA" width={150} height={36} priority />
    </Link>
  )
}
