import { cn } from "@/lib/utils/cn"

interface PriceDisplayProps {
  original?: number
  discounted: number
  period?: string // e.g., "/month"
  className?: string
  discountedPriceClassName?: string
  originalPriceClassName?: string
}

export function PriceDisplay({
  original,
  discounted,
  className,
  discountedPriceClassName,
  originalPriceClassName,
}: PriceDisplayProps) {
  return (
    <div className={cn("flex flex-col items-end", className)}>
      {original !== undefined && original !== discounted && (
        <span
          className={cn(
            "text-base font-normal tracking-[.6px] text-price-original line-through",
            originalPriceClassName
          )}
        >
          ${original.toFixed(2)}
        </span>
      )}

      <span
        className={cn(
          "text-base font-normal tracking-[.6px] text-gray-c-utility",
          discountedPriceClassName
        )}
      >
        {discounted === 0 ? "Free" : `$${discounted.toFixed(2)}`}
      </span>
    </div>
  )
}
