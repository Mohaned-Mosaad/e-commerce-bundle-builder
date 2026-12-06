import * as React from "react"
import { cn } from "@/lib/utils/cn"

interface ProductImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  className?: string
}

export function ProductImage({
  src,
  alt,
  className,
  ...props
}: ProductImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn("object-cover", className)}
      {...props}
    />
  )
}
