import { cn } from "@/lib/utils/cn"

interface PriceDisplayProps {
  original?: number
  discounted: number
  period?: string // e.g., "/month"
  className?: string
  showOriginal?: boolean
  compact?: boolean
}

export function PriceDisplay({
  original,
  discounted,
  className,
}: PriceDisplayProps) {
  return (
    <div className={cn("flex flex-col items-end", className)}>
      {original !== undefined && original !== discounted && (
        <span
          className={cn(
            "text-base font-normal text-price-original line-through"
          )}
        >
          ${original.toFixed(2)}
        </span>
      )}

      <span className={cn("text-base font-normal text-gray-c-utility")}>
        {discounted === 0 ? "Free" : `$${discounted.toFixed(2)}`}
      </span>
    </div>
  )
}
