import accessoriesData from "@/data/accessories.json"
import { ProductCard } from "./ProductCard"
import type { BaseProduct } from "@/types/bundle"
import { useSelection } from "../context"
import type { Category } from "../context"

const accessories = accessoriesData.accessories as Array<BaseProduct>
const CATEGORY: Category = "accessories"

export function Step4Accessories() {
  const { toggle, setQuantity, setColor, isSelected, getQuantity, getColor } =
    useSelection()

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Accessories grid - matching Step1Cameras layout */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {accessories.map((accessory) => (
          <ProductCard
            key={accessory.id}
            product={accessory}
            quantity={getQuantity(CATEGORY, accessory.id)}
            selectedColor={getColor(CATEGORY, accessory.id) || accessory.colors?.[0]?.value}
            isSelected={isSelected(CATEGORY, accessory.id)}
            onQuantityChange={(qty) => setQuantity(CATEGORY, accessory.id, qty)}
            onColorChange={(color) => setColor(CATEGORY, accessory.id, color)}
            onToggle={() => toggle(CATEGORY, accessory)}
          />
        ))}
      </div>
    </div>
  )
}
