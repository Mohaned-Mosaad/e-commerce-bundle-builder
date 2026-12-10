import plansData from "@/data/plans.json"
import type { PlanProduct } from "@/types/bundle"
import { PlanCard } from "./PlanCard"
import { useSelection } from "../context"

const plans = plansData.plans as Array<PlanProduct>

export function Step2Plan() {
  const { selectPlan, isPlanSelected } = useSelection()

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Plans grid - matching Step1Cameras layout */}
      <div className="flex flex-wrap justify-center gap-[15px]">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            product={plan}
            isSelected={isPlanSelected(plan.id)}
            onToggle={() => selectPlan(plan)}
          />
        ))}
      </div>
    </div>
  )
}
