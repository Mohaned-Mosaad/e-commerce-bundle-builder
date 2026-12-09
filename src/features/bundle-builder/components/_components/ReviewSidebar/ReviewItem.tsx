import { PriceDisplay, QuantitySelector } from "@/components/shared"
import { cn } from "cn"

type ReviewItemProps = {
  product: {
    id: string
    name: React.JSX.Element | string
    image: string
    originalPrice: number
    discountedPrice: number
  }
  showQuantitySelector: boolean
  quantity?: number
  onQuantityChange?: (quantity: number) => void
  imageClassName?: string
}
export function ReviewItem({
  product,
  quantity = 0,
  showQuantitySelector,
  onQuantityChange = () => {},
  imageClassName,
}: ReviewItemProps) {
  return (
    <div className="flex w-full items-center justify-between gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div
          className={cn(
            "relative w-[41px] shrink-0 rounded-[5px]",
            imageClassName
          )}
        >
          <img
            src={product.image}
            alt={
              typeof product.name === "string" ? product.name : "Product image"
            }
            className="h-full w-full object-cover"
          />
        </div>

        {typeof product.name === "string" ? (
          <p className="min-w-0 flex-1 text-[14px] leading-[16px] font-medium text-obsidian">
            {product.name}
          </p>
        ) : (
          product.name
        )}

        {showQuantitySelector && (
          <QuantitySelector
            value={quantity}
            onChange={onQuantityChange}
            className="flex-shrink-0"
            buttonClassName="border-2 bg-white disabled:border-gray-c-300 disabled:bg-gray-disabled"
          />
        )}
      </div>

      <PriceDisplay
        original={product.originalPrice}
        discounted={product.discountedPrice}
        originalPriceClassName="text-gray-c-500 text-sm font-medium tracking-[.5%]"
        discountedPriceClassName="text-wyze-purple text-sm font-semibold tracking-[.5%]"
      />
    </div>
  )
}
