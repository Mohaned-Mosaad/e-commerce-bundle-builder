import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils/cn"

interface StepAccordionItemProps {
  value: string
  stepNumber: number
  title: string
  className?: string
  children: React.ReactNode
}

export function StepAccordionItem({
  value,
  stepNumber,
  title,

  className,
  children,
}: StepAccordionItemProps) {
  return (
    <AccordionItem value={value} className={className}>
      <AccordionTrigger
        className={cn(
          "px-6 py-4 text-lg font-semibold text-obsidian transition-colors",
          "border-t border-gray-c-300 bg-white",
          "hover:bg-gray-50 focus:outline-none"
        )}
      >
        Step {stepNumber}: {title}
      </AccordionTrigger>
      <AccordionContent className="p-6">{children}</AccordionContent>
    </AccordionItem>
  )
}
