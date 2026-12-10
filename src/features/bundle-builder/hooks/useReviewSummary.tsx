import { useMemo, type ComponentProps } from "react"
import { ReviewItem } from "../components/_components/ReviewSidebar"
import type { BaseProduct, PlanProduct } from "@/types/bundle"
import { useSelection } from "../context"
import type { Category } from "../context"

type ReviewItemProps = ComponentProps<typeof ReviewItem>
export type ReviewSection = { title: string; items: ReviewItemProps[] }

const FINANCING_MONTHS = 10

function toReviewItem(
  product: BaseProduct,
  quantity: number,
  selectedColor: string,
  onQuantityChange: (quantity: number) => void
): ReviewItemProps {
  // Find the color variant image if available
  const colorVariant = product.colors.find((c) => c.value === selectedColor)
  const image = colorVariant?.image || product.image

  return {
    product: {
      id: product.id,
      name: product.name,
      image,
      originalPrice: product.price.original,
      discountedPrice: product.price.discounted,
    },
    quantity,
    onQuantityChange,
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
  const { state, setQuantity } = useSelection()

  return useMemo(() => {
    // Build sections from actual selections, keyed by category
    const categoryItems = [
      { category: "cameras" as Category, title: "Cameras", items: state.cameras },
      { category: "sensors" as Category, title: "Sensors", items: state.sensors },
      { category: "accessories" as Category, title: "Accessories", items: state.accessories },
    ].map(({ category, title, items }) => ({
      title,
      items: items.map(({ product, quantity, selectedColor }) =>
        toReviewItem(product, quantity, selectedColor, (qty) =>
          setQuantity(category, product.id, qty)
        )
      ),
    }))

    const planItems = state.plan ? [toPlanItem(state.plan.product)] : []

    const sections: ReviewSection[] = [
      ...categoryItems,
      { title: "Plan", items: planItems },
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
  }, [state, setQuantity])
}
