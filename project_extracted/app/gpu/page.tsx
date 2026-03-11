import { ComponentPageLayout } from "@/components/component-page-layout"
import { Monitor } from "lucide-react"

export default function GpuPage() {
  return (
    <ComponentPageLayout
      title="Видеокарта (GPU)"
      subtitle="Графический процессор"
      description="Видеокарта (GPU — Graphics Processing Unit) отвечает за обработку графики и вывод изображения на монитор. Современные видеокарты также используются для машинного обучения, майнинга криптовалют и других параллельных вычислений."
      icon={Monitor}
      iconColor="text-red-400"
      iconBg="bg-red-400/10"
      imageUrl="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=80"
      imageAlt="Современная игровая видеокарта"
      specifications={[
        { label: "Производитель GPU", value: "NVIDIA / AMD / Intel" },
        { label: "Видеопамять", value: "8-24 ГБ GDDR6X" },
        { label: "Шина памяти", value: "128-384 бит" },
        { label: "Частота GPU", value: "1800-2500 МГц" },
        { label: "Шейдерные процессоры", value: "CUDA (NVIDIA) / SP (AMD), 4000-16000" },
        { label: "Трассировка лучей", value: "RT ядра 2-3 поколения" },
        { label: "TDP", value: "150-450 Вт" },
        { label: "Интерфейс", value: "PCIe 4.0 / 5.0 x16" },
      ]}
      features={[
        "Обрабатывает 3D-графику в играх в реальном времени",
        "Аппаратная трассировка лучей для реалистичного освещения",
        "DLSS/FSR — технологии апскейлинга на основе ИИ",
        "Аппаратное кодирование видео (NVENC/VCE)",
        "Используется для ускорения нейросетей и ИИ",
        "Поддержка нескольких мониторов и высоких разрешений",
      ]}
      tips={[
        "Выбирайте видеокарту под разрешение вашего монитора",
        "Для 1080p достаточно RTX 5060 / RTX 4060 или RX 9070 / RX 7600",
        "Для 4K нужны топовые карты: RTX 5090/5080 или RX 9070 XT",
        "Проверьте совместимость с блоком питания по мощности",
        "Убедитесь, что карта поместится в ваш корпус по длине",
      ]}
      manufacturers={["NVIDIA", "AMD", "ASUS", "MSI", "Gigabyte", "EVGA", "Sapphire", "PowerColor"]}
      externalLinks={[
        { label: "Wikipedia: Видеокарта", url: "https://ru.wikipedia.org/wiki/Видеокарта" },
        { label: "GPU Benchmark", url: "https://www.videocardbenchmark.net/" },
      ]}
      prevPage={{ href: "/psu", label: "Блок питания" }}
      nextPage={{ href: "/peripherals", label: "Периферия" }}
    />
  )
}
