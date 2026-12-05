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
}

export type Camera = BaseProduct

export type Plan = {
  id: string
  name: string
  logo: string
  price: ProductPrice
  selected?: boolean
}

export type Sensor = BaseProduct & {
  required?: boolean
  isFree?: boolean
}

export type Protection = BaseProduct & {
  isFree?: boolean
  icon?: string
}
