import { cn } from "@/lib/utils/cn"

import { ColorVariantSelector } from "./_components/ProductCard"

import { Badge } from "@/components/ui/badge"

import type { BaseProduct } from "@/types/bundle"
import {
  LearnMoreLink,
  PriceDisplay,
  ProductImage,
  QuantitySelector,
} from "@/components/shared"

interface ProductCardProps {
  product: BaseProduct
  quantity: number
  selectedColor: string
  isSelected: boolean
  onQuantityChange: (qty: number) => void
  onColorChange: (color: string) => void
  onToggle: () => void
  showQuantity?: boolean
  className?: string
}

export function ProductCard({
  product,
  quantity,
  isSelected,
  onQuantityChange,
  onToggle,
  showQuantity = true,
  className,
  onColorChange,
  selectedColor,
}: ProductCardProps) {
  return (
    <div
      className={cn(
        "relative flex max-w-[350px] items-center gap-3 rounded-[10px] p-2.75 transition-all",
        "border-2 bg-white",
        isSelected ? "border-wyze-purple/70" : "border-transparent",
        "overflow-clip",
        className
      )}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (target.closest("button, a, input, select, [data-no-toggle]")) return
        onToggle()
      }}
    >
      <div className="relative flex h-full min-w-20 items-center justify-center gap-2">
        {/* Discount badge */}
        {product.discountPercent > 0 && (
          <div className="absolute top-0 left-0 z-10">
            <Badge variant="savings" size="sm">
              Save {product.discountPercent}%
            </Badge>
          </div>
        )}

        {/* Product image */}
        <ProductImage
          src={product.image}
          alt={product.name}
          className="w-full max-w-[100px]"
        />
      </div>

      {/* Product info */}
      <div className="flex flex-1 flex-col gap-2">
        {/* Name and description */}
        <div className="min-h-0 flex-1">
          <h3 className="mb-2 text-[16px] leading-none font-semibold text-obsidian">
            {product.name}
          </h3>

          <p className="mb-2.5 text-[12px] leading-[1.3] text-gray-c-700">
            <span>{product.description} </span>
            <LearnMoreLink>Learn More</LearnMoreLink>
          </p>

          {/* Color variants */}
          {product.colors.length > 1 && (
            <div className="mb-2.5 flex items-center gap-1.5">
              <ColorVariantSelector
                colors={product.colors}
                onChange={onColorChange}
                selectedColor={selectedColor}
              />
            </div>
          )}

          {/* Quantity and price */}
          <div className="flex items-end justify-between">
            {showQuantity && product.maxQuantity > 0 && (
              <QuantitySelector
                value={quantity}
                onChange={onQuantityChange}
                min={0}
                max={product.maxQuantity}
              />
            )}

            <PriceDisplay
              original={product.price.original}
              discounted={product.price.discounted}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
