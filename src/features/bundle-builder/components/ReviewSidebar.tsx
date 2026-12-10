import {
  ReviewItem,
  SectionWrapper,
  SummaryBox,
} from "./_components/ReviewSidebar"

import { useReviewSummary } from "../hooks/useReviewSummary"
import { cn } from "cn"

export function ReviewSidebar({ className }: { className?: string }) {
  const { discountedTotal, originalTotal, savings, monthly, sections } =
    useReviewSummary()

  return (
    <div className={cn("h-full bg-purple-light", className)}>
      <h2 className="p-[15px] pb-[5px] text-[12px] leading-none font-medium tracking-[1.6px] text-gray-c-600 uppercase">
        Review
      </h2>
      <div className="mx-auto max-w-[399px]">
        <div className="p-5 pb-[31px]">
          <h3 className="mb-[5px] text-[22px] leading-none font-semibold whitespace-nowrap text-obsidian">
            Your security system
          </h3>
          <p className="mb-[10px] text-[14px] leading-[1.3] font-medium text-gray-c-800">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>

          <div className="flex-1">
            {sections.map(({ title, items }) => (
              <SectionWrapper key={title} title={title}>
                {items.map((props) => {
                  return <ReviewItem key={props.product.id} {...props} />
                })}
              </SectionWrapper>
            ))}
          </div>

          <SummaryBox
            originalTotal={originalTotal}
            discountedTotal={discountedTotal}
            savings={savings}
            monthly={monthly}
          />
        </div>
      </div>
    </div>
  )
}
