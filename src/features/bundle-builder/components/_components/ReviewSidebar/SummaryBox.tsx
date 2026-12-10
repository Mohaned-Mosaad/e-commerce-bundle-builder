import { Button } from "@/components/ui/button"

function SummaryBox({
  originalTotal,
  discountedTotal,
  savings,
  monthly,
}: {
  originalTotal: number
  discountedTotal: number
  savings: number
  monthly: number
}) {
  return (
    <div className="mt-auto border-t border-gray-c-300 pt-4">
      <div className="flex items-start gap-4">
        <img
          src="/assets/images/satisfaction-badge.png"
          alt="Satisfaction guarantee"
          className="size-[78px] shrink-0 object-cover"
        />
        <div className="flex flex-1 flex-col items-end gap-2">
          <p className="rounded-[3px] bg-wyze-purple px-2 py-1.25 text-[12px] leading-none font-medium tracking-[-0.6px] whitespace-nowrap text-white">
            as low as {`$${monthly.toFixed(2)}`}/mo
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-[18px] leading-[20px] font-medium text-gray-c-500 line-through">
              {`$${originalTotal.toFixed(2)}`}
            </span>
            <span className="text-[24px] leading-[32px] font-bold text-wyze-purple">
              {`$${discountedTotal.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 mb-1 text-center text-[12px] leading-none font-semibold text-savings-green">
        {`Congrats! You&apos;re saving $${savings.toFixed(2)} on your security bundle!`}
      </p>

      <Button
        type="button"
        className="h-auto w-full rounded-[4px] bg-wyze-purple px-4 py-3.5 font-tt-norms-pro text-[17px] font-bold text-white transition-colors hover:bg-wyze-purple/90"
      >
        Checkout
      </Button>

      <p className="mt-4 text-center text-[14px] leading-[1.2] text-gray-c-600 italic underline">
        Save my system for later
      </p>
    </div>
  )
}

export { SummaryBox }
