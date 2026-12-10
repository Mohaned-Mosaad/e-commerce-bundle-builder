import { Accordion } from "@/components/ui/accordion"
import { StepAccordionItem } from "@/components/shared/StepAccordionItem"

import { Step1Cameras } from "@/features/bundle-builder/components/Step1Cameras"
import { Step2Plan } from "@/features/bundle-builder/components/Step2Plan"
import { Step3Sensors } from "@/features/bundle-builder/components/Step3Sensors"
import { Step4Accessories } from "@/features/bundle-builder/components/Step4Accessories"

import { NextStepButton } from "./NextStepButton"
import { ReviewSidebar } from "./ReviewSidebar"
import { useSelection } from "../context"
import {
  step1_icon,
  step2_icon,
  step3_icon,
  step4_icon,
} from "@/assets/images/svg"
import { useState } from "react"
import { cn } from "cn"

type Step = {
  value: "step-1" | "step-2" | "step-3" | "step-4"
  stepNumber: number
  title: string
  content: React.ReactNode
  selectedItems: number
  imgSrc: string
}

export function BundleBuilderLayout() {
  const { state } = useSelection()
  const steps = [
    {
      value: "step-1",
      stepNumber: 1,
      title: "Choose your cameras",
      content: <Step1Cameras />,
      selectedItems: state.cameras.length,
      imgSrc: step1_icon,
    },
    {
      value: "step-2",
      stepNumber: 2,
      title: "Choose your plan",
      content: <Step2Plan />,
      selectedItems: state.plan ? 1 : 0,
      imgSrc: step2_icon,
    },
    {
      value: "step-3",
      stepNumber: 3,
      title: "Choose your sensors",
      content: <Step3Sensors />,
      selectedItems: state.sensors.length,
      imgSrc: step3_icon,
    },
    {
      value: "step-4",
      stepNumber: 4,
      title: "Add extra accessories",
      content: <Step4Accessories />,
      selectedItems: state.accessories.length,
      imgSrc: step4_icon,
    },
  ] as const

  const [openSteps, setOpenSteps] = useState<Step["value"][]>(["step-1"])
  const goToStep = (value: Step["value"]) => {
    setOpenSteps([value]) // closes current, opens next
  }

  return (
    <div className="container pt-[31px] lg:py-[50px]">
      <div
        className={cn(
          "flex flex-col justify-center lg:flex-row lg:gap-[29px]",
          "lg:items-start"
        )}
      >
        <h1 className="w-full px-[21px] pb-5 text-center text-[32px] leading-[110%] font-bold tracking-tight text-gray-c-800 lg:hidden">
          Let’s get started!
        </h1>

        <div className="flex-1 lg:w-[768px]">
          <Accordion
            value={openSteps}
            onValueChange={setOpenSteps}
            defaultValue={["step-1"]}
            className={"md:space-y-3"}
          >
            {steps.map((step, idx, arr) => (
              <StepAccordionItem
                key={step.value}
                value={step.value}
                stepNumber={step.stepNumber}
                title={step.title}
                overTitle={`Step ${step.stepNumber} of ${steps.length}`}
                besideIcon={`${step.selectedItems} selected`}
                imgSrc={step.imgSrc}
              >
                {step.content}
                {idx < arr.length - 1 && (
                  <div className="mt-5.5 flex w-full justify-center">
                    <NextStepButton
                      nextStepLabel={arr[idx + 1].title}
                      onClick={() => goToStep(arr[idx + 1].value)}
                    />
                  </div>
                )}
              </StepAccordionItem>
            ))}
          </Accordion>
        </div>

        <ReviewSidebar className="w-full md:w-[399px] lg:block lg:rounded-lg" />
      </div>
    </div>
  )
}
