import { Button } from "@/components/ui/button"
import { useSelection } from "@/features/bundle-builder/context"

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
  const { saveSelection } = useSelection()

  return (
    <div className="border-gray-c-300 pt-4 lg:border-t">
      <div className="flex items-start gap-4 md:flex-col lg:flex-row">
        <div className="md:hidden lg:block">
          <img
            src="/assets/images/satisfaction-badge.png"
            alt="Satisfaction guarantee"
            className="size-[60px] shrink-0 object-cover lg:size-[78px]"
          />
        </div>

        <div className="hidden items-center gap-4 md:flex lg:hidden">
          <img
            src="/assets/images/satisfaction-badge.png"
            alt="Satisfaction guarantee"
            className="w-[130px] shrink-0 object-cover"
          />

          <div className="space-y-3">
            <p className="font-bold">30-day hassle-free returns</p>

            <p>
              If you're not totally in love with the product, we will refund you
              100%.
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-end gap-2 md:w-full md:flex-row md:justify-between lg:w-auto lg:flex-col">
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

      <Button
        type="button"
        variant={"ghost"}
        onClick={saveSelection}
        className="mt-4 h-auto w-full bg-transparent px-0 py-0 font-tt-norms-pro text-[14px] leading-[1.2] text-gray-c-600 italic underline transition-colors hover:text-gray-c-800"
      >
        Save my system for later
      </Button>
    </div>
  )
}

export { SummaryBox }
