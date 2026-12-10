import { ThemeProvider } from "./components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"

import {
  BundleBuilderLayout,
  SelectionProvider,
} from "@/features/bundle-builder"

export function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <SelectionProvider>
          <BundleBuilderLayout />
        </SelectionProvider>
      </TooltipProvider>
    </ThemeProvider>
  )
}

export default App
