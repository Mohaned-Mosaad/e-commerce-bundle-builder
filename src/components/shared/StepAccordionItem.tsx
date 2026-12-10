import { carrot_up } from "@/assets/images/svg"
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
  overTitle?: React.ReactNode
  className?: string
  children: React.ReactNode
  besideIcon?: React.ReactNode
  imgSrc: string
}

export function StepAccordionItem({
  value,
  stepNumber,
  title,
  className,
  children,
  overTitle,
  besideIcon,
  imgSrc,
}: StepAccordionItemProps) {
  return (
    <AccordionItem
      value={value}
      className={cn(
        className,
        "w-full data-open:rounded-lg data-open:bg-purple-light data-open:not-last:border-b-0",
        "border-gray-c-800 not-data-open:border-b"
      )}
    >
      <div className="border-b border-gray-c-800 p-[15px] pb-[5px] text-xs text-gray-c-700 uppercase">
        {overTitle}
      </div>

      <AccordionTrigger
        className={cn(
          "px-[15px] py-5.5 text-[18px] font-semibold text-obsidian transition-colors data-panel-open:bg-purple-light md:text-[22px]",
          "bg-white transition-[padding] aria-expanded:py-4",
          "hover:bg-gray-50 focus:outline-none",
          "**:data-[slot=accordion-trigger-icon]:hidden"
        )}
      >
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="mb-1 flex size-4.25 shrink-0 items-center gap-2 text-sm font-normal text-gray-c-700 md:size-6.5">
              <img src={imgSrc} alt="Step icon" className="w-full" />
            </div>
            Step {stepNumber}: {title}
          </div>

          <div className="flex items-center gap-2">
            <div
              className={cn(
                "text-sm text-wyze-purple lg:hidden",
                "group-aria-expanded/accordion-trigger:block"
              )}
            >
              {besideIcon}
            </div>

            <img
              src={carrot_up}
              alt="trigger icon"
              className="rotate-180 group-aria-expanded/accordion-trigger:rotate-0"
            />
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="p-[15px] pt-0">{children}</AccordionContent>
    </AccordionItem>
  )
}
