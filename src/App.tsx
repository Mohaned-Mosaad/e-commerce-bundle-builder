import { ThemeProvider } from "./components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"

import { BundleBuilderLayout } from "@/features/bundle-builder"

export function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <BundleBuilderLayout />
      </TooltipProvider>
    </ThemeProvider>
  )
}

export default App
