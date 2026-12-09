export type ColorVariant = {
  name: string
  value: string
  image: string
}

export type ProductPrice = {
  original: number
  discounted: number
  period?: string
}

export type BaseProduct = {
  id: string
  name: string
  description: string
  colors: ColorVariant[]
  price: ProductPrice
  discountPercent: number
  maxQuantity: number
  image: string
  largeImage?: string
}

export type PlanProduct = {
  id: string
  name: string
  image: string
  price: ProductPrice
  discountPercent: number
  description: string
}
