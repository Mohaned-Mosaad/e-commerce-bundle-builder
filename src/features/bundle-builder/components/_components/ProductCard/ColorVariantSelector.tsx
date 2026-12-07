import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils/cn"
import type { BaseProduct } from "@/types/bundle"

interface ColorVariantSelectorProps {
  colors: BaseProduct["colors"]
  selectedColor: string
  onChange: (color: string) => void
  disabled?: boolean
  className?: string
}

export function ColorVariantSelector({
  colors,
  selectedColor,
  onChange,
  disabled = false,
  className,
}: ColorVariantSelectorProps) {
  if (!colors.length) return null

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {colors.map((color) => (
        <Button
          key={color.value}
          type="button"
          onClick={() => !disabled && onChange(color.value)}
          disabled={disabled}
          variant={"ghost"}
          className={cn(
            "px-.75 relative inline-flex h-7 max-w-[65px] items-center justify-center gap-0 rounded-[2px] py-px transition-all",
            "border",
            selectedColor === color.value
              ? "border-savings-green bg-green-tint"
              : "border-variant-border",
            "hover:border-savings-green",
            "focus-visible:ring-2 focus-visible:ring-wyze-purple focus-visible:outline-none",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
          title={color.name}
          aria-label={`Select ${color.name}`}
          aria-pressed={selectedColor === color.value}
        >
          <div className="flex h-full w-5.5 shrink-0 items-center">
            <img
              src={color.image}
              alt={color.name}
              className="w-full object-cover"
            />
          </div>

          <span>{color.name}</span>
        </Button>
      ))}
    </div>
  )
}
