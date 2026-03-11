import Link from "next/link"
import { Cpu } from "lucide-react"

const footerLinks = [
  { href: "/motherboard", label: "Материнская плата" },
  { href: "/cpu", label: "Процессор" },
  { href: "/ram", label: "ОЗУ" },
  { href: "/storage", label: "Накопители" },
  { href: "/psu", label: "Блок питания" },
  { href: "/gpu", label: "Видеокарта" },
  { href: "/peripherals", label: "Периферия" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
                <Cpu className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold tracking-tight">PC Hardware</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Практическая работа по аппаратному обеспечению компьютеров. ИрГУПС, ФУТиИТ, группа ИС.1-24-1 (заоч.)
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Компоненты
            </h3>
            <ul className="space-y-2">
              {footerLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Дополнительно
            </h3>
            <ul className="space-y-2">
              {footerLinks.slice(4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>2026 PC Hardware Guide. Практическая работа — ИрГУПС, ФУТиИТ.</p>
        </div>
      </div>
    </footer>
  )
}
