import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils/cn"

interface QuantitySelectorProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  disabled?: boolean
  className?: string
  showLabel?: boolean
  buttonClassName?: string
}

export function QuantitySelector({
  value,
  onChange,
  min = 0,
  max = 99,
  disabled = false,
  className,
  buttonClassName,
}: QuantitySelectorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-[4px]",
        className
      )}
    >
      <Button
        type="button"
        onClick={() => {
          if (disabled || value <= min) return
          onChange(value - 1)
        }}
        disabled={disabled || value <= min}
        variant={"ghost"}
        aria-label="Decrease quantity"
        className={cn(
          "size-5 rounded-sm p-1",
          "border-2 bg-gray-c-100 disabled:border-gray-c-200 disabled:bg-transparent",
          buttonClassName
        )}
      >
        <div className="flex size-full items-center justify-center">
          <img
            src="/assets/icons/minus.svg"
            alt="Decrease quantity"
            className="w-full"
          />
        </div>
      </Button>

      <span className="text-center text-base font-medium text-obsidian">
        {value}
      </span>

      <Button
        type="button"
        onClick={() => {
          if (disabled || value >= max) return
          onChange(value + 1)
        }}
        disabled={disabled || value >= max}
        variant={"ghost"}
        aria-label="Increase quantity"
        className={cn(
          "size-5 rounded-sm p-1",
          "border-2 bg-gray-c-100 disabled:border-gray-c-200 disabled:bg-transparent",
          buttonClassName
        )}
      >
        <div className="flex size-full items-center justify-center">
          <img
            src="/assets/icons/plus.svg"
            alt="Increase quantity"
            className="w-full"
          />
        </div>
      </Button>
    </div>
  )
}
