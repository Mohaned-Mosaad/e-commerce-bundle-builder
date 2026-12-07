import sensorsData from "@/data/sensors.json"
import { ProductCard } from "./ProductCard"
import type { BaseProduct } from "@/types/bundle"

const sensors = sensorsData.sensors as Array<BaseProduct>

export function Step3Sensors() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Sensor grid - 2 columns on desktop, 1 on mobile */}
      <div className="grid grid-cols-1 gap-[15px] md:grid-cols-2">
        {sensors.map((sensor) => (
          <ProductCard
            key={sensor.id}
            product={sensor}
            quantity={sensor.defaultQuantity}
            selectedColor={sensor.colors[0]?.value || ""}
            isSelected={false}
            onQuantityChange={() => {}}
            onColorChange={() => {}}
            onToggle={() => {}}
            showQuantity={sensor.maxQuantity > 0}
          />
        ))}
      </div>
    </div>
  )
}
