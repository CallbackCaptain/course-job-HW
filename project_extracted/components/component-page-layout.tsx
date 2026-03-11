import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface Specification {
  label: string
  value: string
}

interface ComponentPageLayoutProps {
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  iconColor: string
  iconBg: string
  specifications: Specification[]
  features: string[]
  imageUrl: string
  imageAlt: string
  tips: string[]
  prevPage?: { href: string; label: string }
  nextPage?: { href: string; label: string }
  manufacturers?: string[]
  externalLinks?: { label: string; url: string }[]
}

export function ComponentPageLayout({
  title,
  subtitle,
  description,
  icon: Icon,
  iconColor,
  iconBg,
  specifications,
  features,
  imageUrl,
  imageAlt,
  tips,
  prevPage,
  nextPage,
  manufacturers,
  externalLinks,
}: ComponentPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${iconBg}`}>
                  <Icon className={`h-7 w-7 ${iconColor}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{subtitle}</p>
                  <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
                </div>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                {prevPage && (
                  <Link
                    href={prevPage.href}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {prevPage.label}
                  </Link>
                )}
                {nextPage && (
                  <Link
                    href={nextPage.href}
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    {nextPage.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">{description}</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Image */}
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-video w-full">
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-border p-4">
                <p className="text-sm text-muted-foreground">{imageAlt}</p>
              </div>
            </div>

            {/* Specifications */}
            <Card>
              <CardHeader>
                <CardTitle>Характеристики</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {specifications.map((spec, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                      <span className="text-sm text-muted-foreground">{spec.label}</span>
                      <span className="font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features and Tips */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Features */}
              <div>
                <h2 className="mb-6 text-xl font-bold">Основные функции</h2>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tips */}
              <div>
                <h2 className="mb-6 text-xl font-bold">Полезные советы</h2>
                <ul className="space-y-3">
                  {tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded bg-primary/10 text-xs text-primary">
                        {index + 1}
                      </div>
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturers */}
        {manufacturers && manufacturers.length > 0 && (
          <section className="border-t border-border">
            <div className="mx-auto max-w-7xl px-4 py-12">
              <h2 className="mb-6 text-xl font-bold">Популярные производители</h2>
              <div className="flex flex-wrap gap-2">
                {manufacturers.map((manufacturer) => (
                  <Badge key={manufacturer} variant="secondary" className="px-4 py-2">
                    {manufacturer}
                  </Badge>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* External Links */}
        {externalLinks && externalLinks.length > 0 && (
          <section className="border-t border-border bg-card">
            <div className="mx-auto max-w-7xl px-4 py-12">
              <h2 className="mb-6 text-xl font-bold">Полезные ссылки</h2>
              <div className="flex flex-wrap gap-4">
                {externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm transition-colors hover:bg-secondary"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Navigation */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-8">
            <div className="flex items-center justify-between">
              {prevPage ? (
                <Link
                  href={prevPage.href}
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {prevPage.label}
                </Link>
              ) : (
                <div />
              )}
              {nextPage && (
                <Link
                  href={nextPage.href}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {nextPage.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
