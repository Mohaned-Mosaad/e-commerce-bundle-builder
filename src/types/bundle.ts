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
  defaultQuantity: number
  maxQuantity: number
  image: string
  largeImage?: string
  isFree?: boolean
  icon?: string
}
