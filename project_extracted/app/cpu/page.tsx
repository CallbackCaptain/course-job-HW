import { ComponentPageLayout } from "@/components/component-page-layout"
import { Cpu } from "lucide-react"

export default function CpuPage() {
  return (
    <ComponentPageLayout
      title="Процессор (CPU)"
      subtitle="Центральный процессор"
      description="Процессор (CPU — Central Processing Unit) — это мозг компьютера, который выполняет все вычисления и обработку данных. Он интерпретирует и исполняет команды программ, управляет работой всех остальных компонентов системы."
      icon={Cpu}
      iconColor="text-cyan-400"
      iconBg="bg-cyan-400/10"
      imageUrl="https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800&q=80"
      imageAlt="Современный многоядерный процессор Intel"
      specifications={[
        { label: "Производитель", value: "Intel / AMD" },
        { label: "Архитектура", value: "x86-64 / ARM" },
        { label: "Количество ядер", value: "8-24 ядра" },
        { label: "Количество потоков", value: "16-32 потока" },
        { label: "Базовая частота", value: "3.0-4.0 ГГц" },
        { label: "Турбо частота", value: "5.0-6.0 ГГц" },
        { label: "Кэш L3", value: "32-96 МБ" },
        { label: "TDP", value: "65-125 Вт" },
      ]}
      features={[
        "Выполняет арифметические и логические операции",
        "Управляет потоком данных между компонентами",
        "Обрабатывает инструкции операционной системы и программ",
        "Многоядерность позволяет выполнять несколько задач параллельно",
        "Технология Hyper-Threading удваивает количество потоков",
        "Встроенный контроллер памяти для быстрого доступа к ОЗУ",
      ]}
      tips={[
        "Для игр важна высокая тактовая частота одного ядра",
        "Для работы с видео и 3D-графикой выбирайте многоядерные процессоры",
        "Обязательно используйте качественную термопасту",
        "Не забудьте о подходящем кулере для охлаждения",
        "Процессоры с буквой K (Intel) или X (AMD) поддерживают разгон",
      ]}
      manufacturers={["Intel", "AMD"]}
      externalLinks={[
        { label: "Wikipedia: Центральный процессор", url: "https://ru.wikipedia.org/wiki/Центральный_процессор" },
        { label: "CPU Benchmark", url: "https://www.cpubenchmark.net/" },
      ]}
      prevPage={{ href: "/motherboard", label: "Материнская плата" }}
      nextPage={{ href: "/ram", label: "Оперативная память" }}
    />
  )
}
