import camerasData from "@/data/cameras.json"
import { ProductCard } from "./ProductCard"
import type { BaseProduct } from "@/types/bundle"

const cameras = camerasData.cameras as Array<BaseProduct>

export function Step1Cameras() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Camera grid - 2 columns on desktop, 1 on mobile */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {cameras.map((camera) => (
          <ProductCard
            key={camera.id}
            product={camera}
            quantity={camera.defaultQuantity}
            selectedColor={camera.colors[0]?.value}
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
