import plansData from "@/data/plans.json"
import type { BaseProduct } from "@/types/bundle"
import { PlanCard } from "./PlanCard"

const plans = plansData.plans as Array<BaseProduct>

export function Step2Plan() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Plans grid - matching Step1Cameras layout */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            product={plan}
            isSelected={false}
            onToggle={() => {}}
          />
        ))}
      </div>
    </div>
  )
}
