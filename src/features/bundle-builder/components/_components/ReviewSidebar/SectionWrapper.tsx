import React from "react"

export function SectionWrapper({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="border-t border-gray-c-300 py-3">
      <p className="mb-3 text-[12px] leading-[16px] tracking-[0.36px] text-gray-c-400 uppercase">
        {title}
      </p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  )
}
