import camerasData from "@/data/cameras.json"
import { CameraProductCard } from "./CameraProductCard"
import type { Camera } from "@/types/bundle"

const cameras = camerasData.cameras as Array<Camera>

export function Step1Cameras() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Camera grid - 2 columns on desktop, 1 on mobile */}
      <div className="grid grid-cols-1 gap-[15px] md:grid-cols-2">
        {cameras.map((camera) => (
          <CameraProductCard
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
