import accessoriesData from "@/data/accessories.json"
import { ProductCard } from "./ProductCard"
import type { BaseProduct } from "@/types/bundle"

const accessories = accessoriesData.accessories as Array<BaseProduct>

export function Step4Accessories() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Accessories grid - matching Step1Cameras layout */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {accessories.map((accessory) => (
          <ProductCard
            key={accessory.id}
            product={accessory}
            quantity={1}
            selectedColor={accessory.colors?.[0]?.value}
            isSelected={false}
            onQuantityChange={() => {}}
            onColorChange={() => {}}
            onToggle={() => {}}
          />
        ))}
      </div>
    </div>
  )
}
