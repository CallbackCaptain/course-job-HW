import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, Monitor, Keyboard, Mouse, Speaker, Headphones, Camera, Gamepad2 } from "lucide-react"

const peripherals = [
  {
    title: "Монитор",
    icon: Monitor,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    description: "Устройство вывода изображения. Основные характеристики: разрешение, частота обновления, тип матрицы, время отклика.",
    specs: [
      { label: "Разрешение", value: "1920x1080 / 2560x1440 / 3840x2160" },
      { label: "Частота", value: "60-360 Гц" },
      { label: "Матрица", value: "IPS / VA / TN / OLED" },
      { label: "Время отклика", value: "1-5 мс" },
    ],
    brands: ["Samsung", "LG", "ASUS", "Dell", "BenQ"],
  },
  {
    title: "Клавиатура",
    icon: Keyboard,
    color: "text-green-400",
    bgColor: "bg-green-400/10",
    description: "Устройство ввода текста и команд. Бывают мембранные, механические и оптико-механические.",
    specs: [
      { label: "Тип", value: "Мембранная / Механическая" },
      { label: "Подключение", value: "USB / Wireless / Bluetooth" },
      { label: "Переключатели", value: "Cherry MX / Gateron / Outemu" },
      { label: "Раскладка", value: "Full-size / TKL / 60%" },
    ],
    brands: ["Logitech", "Razer", "SteelSeries", "Corsair", "HyperX"],
  },
  {
    title: "Мышь",
    icon: Mouse,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    description: "Устройство для управления курсором и взаимодействия с интерфейсом. Для игр важны сенсор и частота опроса.",
    specs: [
      { label: "Сенсор", value: "Оптический / Лазерный" },
      { label: "DPI", value: "800-25600" },
      { label: "Частота опроса", value: "125-8000 Гц" },
      { label: "Вес", value: "50-120 г" },
    ],
    brands: ["Logitech", "Razer", "SteelSeries", "Zowie", "Glorious"],
  },
  {
    title: "Колонки / Наушники",
    icon: Speaker,
    color: "text-orange-400",
    bgColor: "bg-orange-400/10",
    description: "Устройства вывода звука. Колонки для комнаты, наушники для личного использования и игр.",
    specs: [
      { label: "Тип", value: "2.0 / 2.1 / 5.1 / 7.1" },
      { label: "Подключение", value: "3.5mm / USB / Bluetooth" },
      { label: "Мощность", value: "5-100 Вт RMS" },
      { label: "Частотный диапазон", value: "20 Гц - 20 кГц" },
    ],
    brands: ["Sony", "Bose", "JBL", "Edifier", "Sennheiser"],
  },
  {
    title: "Веб-камера",
    icon: Camera,
    color: "text-pink-400",
    bgColor: "bg-pink-400/10",
    description: "Камера для видеозвонков и стриминга. Важны разрешение, частота кадров и качество микрофона.",
    specs: [
      { label: "Разрешение", value: "720p / 1080p / 4K" },
      { label: "Частота кадров", value: "30-60 fps" },
      { label: "Автофокус", value: "Есть / Нет" },
      { label: "Микрофон", value: "Встроенный / Нет" },
    ],
    brands: ["Logitech", "Razer", "Microsoft", "Elgato"],
  },
  {
    title: "Геймпад",
    icon: Gamepad2,
    color: "text-red-400",
    bgColor: "bg-red-400/10",
    description: "Игровой контроллер для комфортной игры. Особенно удобен для гонок, платформеров и спортивных игр.",
    specs: [
      { label: "Подключение", value: "USB / Bluetooth / 2.4 ГГц" },
      { label: "Вибрация", value: "Есть / Нет" },
      { label: "Совместимость", value: "PC / PlayStation / Xbox" },
      { label: "Автономность", value: "20-40 часов" },
    ],
    brands: ["Sony", "Microsoft", "Nintendo", "8BitDo"],
  },
]

export default function PeripheralsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-purple-400/10">
                <Monitor className="h-7 w-7 text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Внешние устройства</p>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Периферия</h1>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              Периферийные устройства — это внешние компоненты, которые подключаются к компьютеру для ввода, 
              вывода или хранения информации. Сюда входят монитор, клавиатура, мышь, колонки и другие устройства.
            </p>
          </div>
        </section>

        {/* Peripherals Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-2">
            {peripherals.map((peripheral) => (
              <Card key={peripheral.title} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${peripheral.bgColor}`}>
                      <peripheral.icon className={`h-6 w-6 ${peripheral.color}`} />
                    </div>
                    <div>
                      <CardTitle>{peripheral.title}</CardTitle>
                      <CardDescription className="mt-1">{peripheral.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {peripheral.specs.map((spec, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{spec.label}</span>
                        <span className="font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {peripheral.brands.map((brand) => (
                      <Badge key={brand} variant="secondary">
                        {brand}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Tips Section */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12">
            <h2 className="mb-6 text-xl font-bold">Советы по выбору периферии</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    Для игр выбирайте мониторы с высокой частотой обновления (144+ Гц) и низким временем отклика
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    Механические клавиатуры долговечнее и приятнее в использовании
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    Лёгкие мыши (до 80г) лучше для шутеров от первого лица
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    IPS матрицы лучше для работы с цветом, VA — для контраста
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    Беспроводные устройства удобнее, но требуют зарядки
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    Протестируйте устройства перед покупкой, если возможно
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-8">
            <div className="flex items-center justify-between">
              <Link
                href="/gpu"
                className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Видеокарта
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                На главную
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
