import { ComponentPageLayout } from "@/components/component-page-layout"
import { Zap } from "lucide-react"

export default function PsuPage() {
  return (
    <ComponentPageLayout
      title="Блок питания (PSU)"
      subtitle="Источник питания"
      description="Блок питания (PSU — Power Supply Unit) преобразует переменный ток из розетки в постоянный ток нужного напряжения для питания всех компонентов компьютера. От качества БП зависит стабильность и долговечность всей системы."
      icon={Zap}
      iconColor="text-yellow-400"
      iconBg="bg-yellow-400/10"
      imageUrl="/thermalright-tg850.png"
      imageAlt="Thermalright TG 850 — модульный БП 850W, ATX 3.0, 80 Plus Gold"
      specifications={[
        { label: "Мощность", value: "500-1200 Вт" },
        { label: "Сертификация", value: "80 Plus Bronze/Gold/Platinum" },
        { label: "Модульность", value: "Полумодульный / Модульный" },
        { label: "Линия 12В", value: "Одна / Несколько линий" },
        { label: "Разъём ATX 24-pin", value: "Основное питание платы" },
        { label: "Разъём CPU 8-pin", value: "Питание процессора" },
        { label: "Разъёмы PCIe", value: "6+2 pin для видеокарт" },
        { label: "Вентилятор", value: "120-140 мм" },
      ]}
      features={[
        "Преобразует 220В переменного тока в 3.3В, 5В и 12В постоянного",
        "Защита от перенапряжения, короткого замыкания, перегрева",
        "Модульные кабели позволяют подключать только нужные провода",
        "80 Plus сертификация гарантирует энергоэффективность",
        "Активный PFC улучшает коэффициент мощности",
        "Тихие вентиляторы с режимом Zero RPM при низкой нагрузке",
      ]}
      tips={[
        "Берите БП с запасом 20-30% от расчётной мощности системы",
        "80 Plus Gold — оптимальный баланс цены и эффективности",
        "Модульные БП упрощают сборку и улучшают вентиляцию",
        "Не экономьте на БП — от него зависит безопасность системы",
        "Проверьте наличие нужных разъёмов для вашей видеокарты",
      ]}
      manufacturers={["Seasonic", "Corsair", "be quiet!", "EVGA", "Thermaltake", "Cooler Master"]}
      externalLinks={[
        { label: "Wikipedia: Блок питания", url: "https://ru.wikipedia.org/wiki/Блок_питания" },
        { label: "Калькулятор мощности", url: "https://outervision.com/power-supply-calculator" },
      ]}
      prevPage={{ href: "/storage", label: "Накопители" }}
      nextPage={{ href: "/gpu", label: "Видеокарта" }}
    />
  )
}
