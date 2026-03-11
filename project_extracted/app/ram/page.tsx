import { ComponentPageLayout } from "@/components/component-page-layout"
import { MemoryStick } from "lucide-react"

export default function RamPage() {
  return (
    <ComponentPageLayout
      title="Оперативная память (RAM)"
      subtitle="Модули памяти"
      description="Оперативная память (RAM — Random Access Memory) — это быстрая энергозависимая память, которая хранит данные запущенных программ и операционной системы. При выключении компьютера все данные в ОЗУ стираются."
      icon={MemoryStick}
      iconColor="text-blue-400"
      iconBg="bg-blue-400/10"
      imageUrl="https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&q=80"
      imageAlt="Модули оперативной памяти DDR5"
      specifications={[
        { label: "Тип памяти", value: "DDR4 / DDR5" },
        { label: "Объём модуля", value: "8-32 ГБ" },
        { label: "Частота", value: "3200-6400 МГц" },
        { label: "Тайминги", value: "CL16 (DDR4) / CL28-CL40 (DDR5)" },
        { label: "Напряжение", value: "1.1-1.35 В" },
        { label: "Форм-фактор", value: "DIMM / SO-DIMM" },
        { label: "Каналы", value: "Dual Channel / Quad Channel" },
        { label: "Профили XMP/EXPO", value: "Да" },
      ]}
      features={[
        "Хранит данные активных программ для быстрого доступа",
        "Обеспечивает многозадачность операционной системы",
        "Кэширует часто используемые файлы и данные",
        "Dual Channel удваивает пропускную способность",
        "XMP/EXPO профили упрощают разгон памяти",
        "Радиаторы охлаждения в игровых модулях",
      ]}
      tips={[
        "Устанавливайте модули парами для активации Dual Channel",
        "Минимум 16 ГБ для комфортной работы в 2026 году",
        "DDR5 быстрее, но DDR4 дешевле и достаточна для большинства задач",
        "Проверьте совместимость с материнской платой (QVL список)",
        "Для игр важнее объём, для работы — частота и тайминги",
      ]}
      manufacturers={["Kingston", "Corsair", "G.Skill", "Crucial", "Samsung", "TeamGroup"]}
      externalLinks={[
        { label: "Wikipedia: Оперативная память", url: "https://ru.wikipedia.org/wiki/Оперативная_память" },
      ]}
      prevPage={{ href: "/cpu", label: "Процессор" }}
      nextPage={{ href: "/storage", label: "Накопители" }}
    />
  )
}
