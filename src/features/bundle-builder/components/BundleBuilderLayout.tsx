import { Accordion } from "@/components/ui/accordion"
import { StepAccordionItem } from "@/components/shared/StepAccordionItem"

import { Step1Cameras } from "@/features/bundle-builder/components/Step1Cameras"
import { Step2Plan } from "@/features/bundle-builder/components/Step2Plan"
import { Step3Sensors } from "@/features/bundle-builder/components/Step3Sensors"
import { Step4Accessories } from "@/features/bundle-builder/components/Step4Accessories"

import { NextStepButton } from "./NextStepButton"
import { ReviewSidebar } from "./ReviewSidebar"
import {
  step1_icon,
  step2_icon,
  step3_icon,
  step4_icon,
} from "@/assets/images/svg"
import { useState } from "react"

const steps = [
  {
    value: "step-1",
    stepNumber: 1,
    title: "Choose your cameras",
    content: <Step1Cameras />,
    selectedItems: 0,
    imgSrc: step1_icon,
  },
  {
    value: "step-2",
    stepNumber: 2,
    title: "Choose your plan",
    content: <Step2Plan />,
    selectedItems: 2,
    imgSrc: step2_icon,
  },
  {
    value: "step-3",
    stepNumber: 3,
    title: "Choose your sensors",
    content: <Step3Sensors />,
    selectedItems: 1,
    imgSrc: step3_icon,
  },
  {
    value: "step-4",
    stepNumber: 4,
    title: "Add extra accessories",
    content: <Step4Accessories />,
    selectedItems: 4,
    imgSrc: step4_icon,
  },
] as const

type Step = (typeof steps)[number]

export function BundleBuilderLayout() {
  const [openSteps, setOpenSteps] = useState<Step["value"][]>(["step-1"])
  const goToStep = (value: Step["value"]) => {
    setOpenSteps([value]) // closes current, opens next
  }

  return (
    <div className="container lg:py-[50px]">
      <div className="flex w-full flex-1 gap-[29px] overflow-hidden">
        <div className="w-[768px] flex-1">
          <Accordion
            value={openSteps}
            onValueChange={setOpenSteps}
            defaultValue={["step-1"]}
            className={"space-y-3"}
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

        <div className="hidden w-[399px] self-start lg:block">
          <ReviewSidebar />
        </div>
      </div>
    </div>
  )
}
