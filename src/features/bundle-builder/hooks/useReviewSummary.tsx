import { useMemo, type ComponentProps } from "react"
import { ReviewItem } from "../components/_components/ReviewSidebar"
import type { BaseProduct, PlanProduct } from "@/types/bundle"

import camerasData from "@/data/cameras.json"
import sensorsData from "@/data/sensors.json"
import accessories from "@/data/accessories.json"
import plansData from "@/data/plans.json"

type ReviewItemProps = ComponentProps<typeof ReviewItem>
export type ReviewSection = { title: string; items: ReviewItemProps[] }

const FINANCING_MONTHS = 10

function toReviewItem(product: BaseProduct): ReviewItemProps {
  return {
    product: {
      id: product.id,
      name: product.name,
      image: product.image,
      originalPrice: product.price.original,
      discountedPrice: product.price.discounted,
    },
    quantity: 1,
    onQuantityChange: () => {},
    showQuantitySelector: true,
  }
}

function toPlanItem(plan: PlanProduct): ReviewItemProps {
  const [first, second] = plan.name.split(" ")
  return {
    product: {
      id: plan.id,
      name: (
        <p className="-ms-2 min-w-0 flex-1 text-base leading-[100%] font-bold tracking-tight text-black">
          <span>{first} </span>
          <span className="text-wyze-purple">{second}</span>
        </p>
      ),
      image: plan.image,
      originalPrice: plan.price.original,
      discountedPrice: plan.price.discounted,
    },
    imageClassName: "w-5.5",
    showQuantitySelector: false,
  }
}

export function useReviewSummary() {
  return useMemo(() => {
    const cameras = camerasData.cameras as BaseProduct[]
    const sensors = sensorsData.sensors as BaseProduct[]
    const accessoryList = accessories.accessories as BaseProduct[]
    const plans = plansData.plans as PlanProduct[]

    const sections: ReviewSection[] = [
      { title: "Cameras", items: cameras.slice(0, 2).map(toReviewItem) },
      { title: "Sensors", items: sensors.map(toReviewItem) },
      { title: "Accessories", items: accessoryList.map(toReviewItem) },
      { title: "Plan", items: plans.map(toPlanItem) },
      {
        title: "",
        items: [
          {
            product: {
              id: "fast-shipping",
              name: "Fast shipping",
              image: "/assets/images/fast-shipping.png",
              originalPrice: 5.99,
              discountedPrice: 0,
            },
            showQuantitySelector: false,
          },
        ],
      },
    ]

    const allItems = sections.flatMap((s) => s.items)

    const originalCents = allItems.reduce(
      (sum, { product, quantity = 1 }) =>
        sum + product.originalPrice * quantity,
      0
    )
    const discountedCents = allItems.reduce(
      (sum, { product, quantity = 1 }) =>
        sum + product.discountedPrice * quantity,
      0
    )

    return {
      sections,
      originalTotal: originalCents,
      discountedTotal: discountedCents,
      savings: originalCents - discountedCents,
      monthly: discountedCents / FINANCING_MONTHS,
    }
  }, [])
}
