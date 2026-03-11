import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cpu, Monitor, HardDrive, Zap, CircuitBoard, MemoryStick, MonitorSpeaker, ArrowRight, BookOpen, Wrench, GraduationCap } from "lucide-react"

const components = [
  {
    href: "/motherboard",
    title: "Материнская плата",
    description: "Основа компьютера, соединяющая все компоненты в единую систему",
    icon: CircuitBoard,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
  {
    href: "/cpu",
    title: "Процессор (CPU)",
    description: "Мозг компьютера, выполняющий все вычисления и обработку данных",
    icon: Cpu,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
  {
    href: "/ram",
    title: "Оперативная память",
    description: "Быстрая память для хранения данных во время работы программ",
    icon: MemoryStick,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    href: "/storage",
    title: "Накопители",
    description: "HDD и SSD диски для долговременного хранения данных",
    icon: HardDrive,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
  {
    href: "/psu",
    title: "Блок питания",
    description: "Обеспечивает электропитание всех компонентов компьютера",
    icon: Zap,
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
  },
  {
    href: "/gpu",
    title: "Видеокарта (GPU)",
    description: "Отвечает за вывод изображения и обработку графики",
    icon: Monitor,
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  {
    href: "/peripherals",
    title: "Периферия",
    description: "Монитор, клавиатура, мышь и другие внешние устройства",
    icon: MonitorSpeaker,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
            <div className="max-w-3xl">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  <GraduationCap className="mr-1 h-3 w-3" />
                  Практическая работа
                </Badge>
                <Badge variant="outline" className="text-muted-foreground">
                  ИрГУПС — ФУТиИТ
                </Badge>
              </div>
              <h1 className="text-pretty text-4xl font-bold tracking-tight md:text-6xl">
                Изучаем{" "}
                <span className="text-primary">компьютерное железо</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl">
                Полный гид по аппаратной части компьютера. Узнайте о материнской плате,
                процессоре, видеокарте и других компонентах ПК.
              </p>
              <p className="mt-2 text-sm text-muted-foreground/70">
                Выполнил студент группы ИС.1-24-1 (заоч.) факультета Управления на транспорте и информационных технологий
              </p>
              <div className="mt-8">
                <Link
                  href="/motherboard"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Начать изучение
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Components Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Компоненты ПК</h2>
            <p className="mt-4 text-muted-foreground">
              Выберите компонент для подробного изучения
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((component) => (
              <Link key={component.href} href={component.href} className="group">
                <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                  <CardHeader>
                    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${component.bgColor}`}>
                      <component.icon className={`h-6 w-6 ${component.color}`} />
                    </div>
                    <CardTitle className="flex items-center justify-between">
                      {component.title}
                      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:text-primary group-hover:opacity-100" />
                    </CardTitle>
                    <CardDescription>{component.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Info Section */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">О проекте</h2>
                <p className="mt-4 text-muted-foreground">
                  Практическая работа выполнена в Иркутском государственном университете путей сообщения (ИрГУПС)
                  на факультете Управления на транспорте и информационных технологий.
                  Здесь собрана информация об основных компонентах компьютера,
                  их характеристиках и функциях.
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                      <GraduationCap className="h-3 w-3 text-primary" />
                    </div>
                    Группа ИС.1-24-1 (заочная форма обучения)
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                      <BookOpen className="h-3 w-3 text-primary" />
                    </div>
                    7 разделов с подробной информацией о компонентах ПК
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                      <Wrench className="h-3 w-3 text-primary" />
                    </div>
                    Характеристики, иллюстрации и описания
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-background p-6">
                <h3 className="text-lg font-semibold">Программы для диагностики</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Для получения информации о своем ПК можно использовать:
                </p>
                <div className="mt-4 space-y-2">
                  {["CPU-Z", "GPU-Z", "HWiNFO", "Speccy", "AIDA64"].map((program) => (
                    <div key={program} className="flex items-center gap-2 rounded-md bg-secondary/50 px-3 py-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      {program}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
