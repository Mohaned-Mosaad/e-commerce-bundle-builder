import { ThemeProvider } from "./components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"

export function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>{null} </TooltipProvider>
    </ThemeProvider>
  )
}

export default App
