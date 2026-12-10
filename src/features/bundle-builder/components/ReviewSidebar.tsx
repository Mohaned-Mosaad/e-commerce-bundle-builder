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
    <div className={cn("bg-purple-light", className)}>
      <h2 className="p-[15px] pb-[5px] text-[12px] leading-none font-medium tracking-[1.6px] text-gray-c-600 uppercase sm:hidden lg:block">
        Review
      </h2>

      <div className="mx-auto items-start p-5 pb-[31px] sm:flex sm:gap-4 md:gap-[52px] lg:block">
        <div>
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
        </div>

        <SummaryBox
          originalTotal={originalTotal}
          discountedTotal={discountedTotal}
          savings={savings}
          monthly={monthly}
        />
      </div>
    </div>
  )
}
