import { cn } from "@/lib/utils/cn"

interface LearnMoreLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode
  className?: string
}

export function LearnMoreLink({
  children = "Learn More",
  className,
  ...props
}: LearnMoreLinkProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center gap-0.5 text-link underline underline-offset-2",
        "transition-colors hover:text-link/80",
        "cursor-pointer text-[12px] font-medium",
        className
      )}
      {...props}
      children={children}
    />
  )
}
