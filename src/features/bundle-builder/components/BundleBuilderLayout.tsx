import { Accordion } from "@/components/ui/accordion"
import { StepAccordionItem } from "@/components/shared/StepAccordionItem"
import { Step1Cameras } from "@/features/bundle-builder/components/Step1Cameras"
import { Step2Plan } from "@/features/bundle-builder/components/Step2Plan"
import { Step3Sensors } from "@/features/bundle-builder/components/Step3Sensors"
import { Step4Protection } from "@/features/bundle-builder/components/Step4Protection"
import { ReviewSidebar } from "@/features/bundle-builder/components/ReviewSidebar"

export function BundleBuilderLayout() {
  return (
    <div className="container lg:py-[50px]">
      <div className="flex w-full flex-1 gap-[29px] overflow-hidden">
        <div className="w-[768px] flex-1">
          <Accordion defaultValue={["step-1"]}>
            <StepAccordionItem
              value="step-1"
              stepNumber={1}
              title="Choose your cameras"
            >
              <Step1Cameras />
            </StepAccordionItem>

            <StepAccordionItem
              value="step-2"
              stepNumber={2}
              title="Choose your plan"
            >
              <Step2Plan />
            </StepAccordionItem>

            <StepAccordionItem
              value="step-3"
              stepNumber={3}
              title="Choose your sensors"
            >
              <Step3Sensors />
            </StepAccordionItem>

            <StepAccordionItem
              value="step-4"
              stepNumber={4}
              title="Add extra protection"
            >
              <Step4Protection />
            </StepAccordionItem>
          </Accordion>
        </div>

        <div className="hidden w-[399px] lg:block">
          <ReviewSidebar />
        </div>
      </div>
    </div>
  )
}
