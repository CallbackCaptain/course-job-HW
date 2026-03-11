import { ComponentPageLayout } from "@/components/component-page-layout"
import { CircuitBoard } from "lucide-react"

export default function MotherboardPage() {
  return (
    <ComponentPageLayout
      title="Материнская плата"
      subtitle="Основной компонент"
      description="Материнская плата (motherboard) — это главная печатная плата компьютера, которая объединяет все компоненты системы. Она обеспечивает электрическое соединение и обмен данными между процессором, памятью, видеокартой и другими устройствами."
      icon={CircuitBoard}
      iconColor="text-emerald-400"
      iconBg="bg-emerald-400/10"
      imageUrl="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
      imageAlt="Современная материнская плата"
      specifications={[
        { label: "Форм-фактор", value: "ATX / Micro-ATX / Mini-ITX" },
        { label: "Сокет", value: "LGA 1700 / AM5 / AM4" },
        { label: "Чипсет", value: "Intel Z790 / AMD X670" },
        { label: "Слоты памяти", value: "4x DDR5 DIMM" },
        { label: "Слоты расширения", value: "PCIe 5.0 x16, PCIe 4.0" },
        { label: "Порты SATA", value: "6x SATA III 6Gb/s" },
        { label: "Слоты M.2", value: "3-4x NVMe SSD" },
        { label: "USB порты", value: "USB 3.2 Gen 2, USB-C" },
      ]}
      features={[
        "Соединяет все компоненты компьютера в единую систему",
        "Распределяет питание от блока питания к компонентам",
        "Содержит BIOS/UEFI для управления настройками системы",
        "Обеспечивает слоты расширения для дополнительных устройств",
        "Интегрирует звуковую карту, сетевой адаптер",
        "Управляет системой охлаждения через разъемы вентиляторов",
      ]}
      tips={[
        "Выбирайте материнскую плату с подходящим сокетом под ваш процессор",
        "Обратите внимание на поддержку типа памяти (DDR4 или DDR5)",
        "Проверьте наличие достаточного количества USB и SATA портов",
        "Убедитесь, что форм-фактор подходит к вашему корпусу",
        "Для разгона выбирайте платы на чипсетах Z-серии (Intel) или X-серии (AMD)",
      ]}
      manufacturers={["ASUS", "MSI", "Gigabyte", "ASRock", "EVGA", "Biostar"]}
      externalLinks={[
        { label: "Wikipedia: Материнская плата", url: "https://ru.wikipedia.org/wiki/Материнская_плата" },
      ]}
      prevPage={{ href: "/", label: "Главная" }}
      nextPage={{ href: "/cpu", label: "Процессор" }}
    />
  )
}
