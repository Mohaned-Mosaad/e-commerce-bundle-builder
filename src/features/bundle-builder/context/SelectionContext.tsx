import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react"
import type { BaseProduct, PlanProduct } from "@/types/bundle"

export type Category = "cameras" | "sensors" | "accessories"

export type SelectedItem = {
  product: BaseProduct
  quantity: number
  selectedColor: string
}

export type SelectedCamera = SelectedItem
export type SelectedSensor = SelectedItem
export type SelectedAccessory = SelectedItem

export type SelectedPlan = { product: PlanProduct }

export type SelectionState = Record<Category, SelectedItem[]> & {
  plan: SelectedPlan | null
}

type SelectionContextType = {
  state: SelectionState
  toggle: (category: Category, product: BaseProduct) => void
  setQuantity: (category: Category, id: string, quantity: number) => void
  setColor: (category: Category, id: string, color: string) => void
  selectPlan: (plan: PlanProduct) => void
  isSelected: (category: Category, id: string) => boolean
  getQuantity: (category: Category, id: string) => number
  getColor: (category: Category, id: string) => string
  isPlanSelected: (planId: string) => boolean
  resetSelection: () => void
  saveSelection: () => void
}

const SelectionContext = createContext<SelectionContextType | undefined>(
  undefined
)

const STORAGE_KEY = "savedBundleSystem"

function loadInitialState(): SelectionState {
  if (typeof window === "undefined") {
    return {
      cameras: [],
      sensors: [],
      accessories: [],
      plan: null,
    }
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        cameras: parsed.cameras ?? [],
        sensors: parsed.sensors ?? [],
        accessories: parsed.accessories ?? [],
        plan: parsed.plan ?? null,
      }
    }
  } catch {
    // Ignore parse errors, return empty state
  }
  return {
    cameras: [],
    sensors: [],
    accessories: [],
    plan: null,
  }
}

// Pure helper: apply changes to one item in one category
function patchItem(
  state: SelectionState,
  category: Category,
  id: string,
  changes: Partial<Pick<SelectedItem, "quantity" | "selectedColor">>
): SelectionState {
  return {
    ...state,
    [category]: state[category].map((item) =>
      item.product.id === id ? { ...item, ...changes } : item
    ),
  }
}

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(loadInitialState)

  const toggle = useCallback((category: Category, product: BaseProduct) => {
    setState((prev) => {
      const items = prev[category]
      const exists = items.some((i) => i.product.id === product.id)
      return {
        ...prev,
        [category]: exists
          ? items.filter((i) => i.product.id !== product.id)
          : [
              ...items,
              {
                product,
                quantity: 1,
                selectedColor: product.colors[0]?.value ?? "",
              },
            ],
      }
    })
  }, [])

  const setQuantity = useCallback(
    (category: Category, id: string, quantity: number) =>
      setState((prev) =>
        patchItem(prev, category, id, { quantity: Math.max(0, quantity) })
      ),
    []
  )

  const setColor = useCallback(
    (category: Category, id: string, selectedColor: string) =>
      setState((prev) => patchItem(prev, category, id, { selectedColor })),
    []
  )

  // Single selection: clicking the selected plan deselects it
  const selectPlan = useCallback((plan: PlanProduct) => {
    setState((prev) => ({
      ...prev,
      plan: prev.plan?.product.id === plan.id ? null : { product: plan },
    }))
  }, [])

  const resetSelection = useCallback(() => setState(loadInitialState()), [])

  const saveSelection = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore serialization errors
    }
  }, [state])

  const value = useMemo<SelectionContextType>(() => {
    const find = (category: Category, id: string) =>
      state[category].find((i) => i.product.id === id)

    return {
      state,
      toggle,
      setQuantity,
      setColor,
      selectPlan,
      resetSelection,
      saveSelection,
      isSelected: (category, id) => !!find(category, id),
      getQuantity: (category, id) => find(category, id)?.quantity ?? 0,
      getColor: (category, id) => find(category, id)?.selectedColor ?? "",
      isPlanSelected: (planId) => state.plan?.product.id === planId,
    }
  }, [
    state,
    toggle,
    setQuantity,
    setColor,
    selectPlan,
    resetSelection,
    saveSelection,
  ])

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  )
}

export function useSelection() {
  const context = useContext(SelectionContext)
  if (!context) {
    throw new Error("useSelection must be used within a SelectionProvider")
  }
  return context
}
