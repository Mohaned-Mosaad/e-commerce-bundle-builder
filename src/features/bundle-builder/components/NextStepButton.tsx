"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils/cn"

interface NextStepButtonProps {
  /** The label for the next step (e.g., "Choose your plan") */
  nextStepLabel: string
  /** Optional click handler */
  onClick?: () => void
  /** Whether the button is disabled */
  disabled?: boolean
}

export function NextStepButton({
  nextStepLabel,
  onClick,
  disabled = false,
}: NextStepButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "border-wyze-purple text-wyze-purple",
        "h-[39px] rounded-[7px] px-[24px] py-[5px]",
        "text-[18px] leading-[24px] font-semibold",
        "hover:border-wyze-purple hover:bg-purple-light",
        "disabled:cursor-not-allowed disabled:opacity-50"
      )}
      onClick={onClick}
      disabled={disabled}
    >
      Next: {nextStepLabel}
    </Button>
  )
}
