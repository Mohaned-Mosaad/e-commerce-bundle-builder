import camerasData from "@/data/cameras.json"
import { ProductCard } from "./ProductCard"
import type { BaseProduct } from "@/types/bundle"
import { useSelection } from "../context"
import type { Category } from "../context"

const cameras = camerasData.cameras as Array<BaseProduct>
const CATEGORY: Category = "cameras"

export function Step1Cameras() {
  const { toggle, setQuantity, setColor, isSelected, getQuantity, getColor } =
    useSelection()

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Camera grid - 2 columns on desktop, 1 on mobile */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {cameras.map((camera) => (
          <ProductCard
            key={camera.id}
            product={camera}
            quantity={getQuantity(CATEGORY, camera.id)}
            selectedColor={getColor(CATEGORY, camera.id)}
            isSelected={isSelected(CATEGORY, camera.id)}
            onQuantityChange={(qty) => setQuantity(CATEGORY, camera.id, qty)}
            onColorChange={(color) => setColor(CATEGORY, camera.id, color)}
            onToggle={() => toggle(CATEGORY, camera)}
          />
        ))}
      </div>
    </div>
  )
}
