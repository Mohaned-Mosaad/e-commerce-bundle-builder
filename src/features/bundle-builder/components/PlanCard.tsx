import { cn } from "@/lib/utils/cn"

import { Badge } from "@/components/ui/badge"

import type { PlanProduct } from "@/types/bundle"
import { LearnMoreLink, PriceDisplay, ProductImage } from "@/components/shared"

interface ProductCardProps {
  product: PlanProduct
  onToggle: () => void
  className?: string
  isSelected: boolean
}

export function PlanCard({
  product,
  isSelected,
  onToggle,
  className,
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
      <div className="relative flex h-full min-w-15 items-center justify-center gap-2">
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
          className="w-full max-w-25"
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

          {/* Quantity and price */}
          <div className="flex flex-1 items-end justify-end">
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
