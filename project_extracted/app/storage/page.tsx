import { ComponentPageLayout } from "@/components/component-page-layout"
import { HardDrive } from "lucide-react"

export default function StoragePage() {
  return (
    <ComponentPageLayout
      title="Накопители данных"
      subtitle="HDD и SSD"
      description="Накопители — это устройства для долговременного хранения данных. Существует два основных типа: HDD (жёсткие диски с магнитными пластинами) и SSD (твердотельные накопители на основе флеш-памяти). SSD значительно быстрее, но дороже за гигабайт."
      icon={HardDrive}
      iconColor="text-amber-400"
      iconBg="bg-amber-400/10"
      imageUrl="/samsung-960-evo.png"
      imageAlt="Samsung 960 EVO NVMe SSD M.2 250GB"
      specifications={[
        { label: "Тип накопителя", value: "HDD / SSD SATA / SSD NVMe" },
        { label: "Объём", value: "256 ГБ - 8 ТБ" },
        { label: "Интерфейс", value: "SATA III / PCIe 4.0 / PCIe 5.0" },
        { label: "Форм-фактор", value: "2.5\" / 3.5\" / M.2 2280" },
        { label: "Скорость чтения SSD", value: "до 14 000 МБ/с (NVMe PCIe 5.0)" },
        { label: "Скорость записи SSD", value: "до 12 000 МБ/с (NVMe PCIe 5.0)" },
        { label: "Скорость HDD", value: "100-200 МБ/с" },
        { label: "Ресурс SSD (TBW)", value: "300-1200 ТБ" },
      ]}
      features={[
        "Хранит операционную систему, программы и файлы",
        "SSD обеспечивает мгновенную загрузку системы и программ",
        "HDD идеален для хранения больших объёмов данных",
        "NVMe SSD использует шину PCIe для максимальной скорости",
        "M.2 форм-фактор не требует кабелей подключения",
        "DRAM кэш в SSD ускоряет работу с мелкими файлами",
      ]}
      tips={[
        "Установите систему на SSD для максимальной скорости",
        "Используйте HDD для хранения фильмов, фото и архивов",
        "NVMe SSD в 5-7 раз быстрее SATA SSD",
        "Проверяйте наличие DRAM буфера в SSD",
        "Оставляйте 10-20% свободного места на SSD для оптимальной работы",
      ]}
      manufacturers={["Samsung", "Western Digital", "Seagate", "Kingston", "Crucial", "ADATA"]}
      externalLinks={[
        { label: "Wikipedia: Твердотельный накопитель", url: "https://ru.wikipedia.org/wiki/Твердотельный_накопитель" },
        { label: "Wikipedia: Жёсткий диск", url: "https://ru.wikipedia.org/wiki/Жёсткий_диск" },
      ]}
      prevPage={{ href: "/ram", label: "Оперативная память" }}
      nextPage={{ href: "/psu", label: "Блок питания" }}
    />
  )
}
