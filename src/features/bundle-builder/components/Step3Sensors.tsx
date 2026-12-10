import sensorsData from "@/data/sensors.json"
import { ProductCard } from "./ProductCard"
import type { BaseProduct } from "@/types/bundle"
import { useSelection } from "../context"
import type { Category } from "../context"

const sensors = sensorsData.sensors as Array<BaseProduct>
const CATEGORY: Category = "sensors"

export function Step3Sensors() {
  const { toggle, setQuantity, setColor, isSelected, getQuantity, getColor } =
    useSelection()

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Sensor grid - 2 columns on desktop, 1 on mobile */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {sensors.map((sensor) => (
          <ProductCard
            key={sensor.id}
            product={sensor}
            quantity={getQuantity(CATEGORY, sensor.id)}
            selectedColor={getColor(CATEGORY, sensor.id) || sensor.colors[0]?.value || ""}
            isSelected={isSelected(CATEGORY, sensor.id)}
            onQuantityChange={(qty) => setQuantity(CATEGORY, sensor.id, qty)}
            onColorChange={(color) => setColor(CATEGORY, sensor.id, color)}
            onToggle={() => toggle(CATEGORY, sensor)}
            showQuantity={sensor.maxQuantity > 0}
          />
        ))}
      </div>
    </div>
  )
}
