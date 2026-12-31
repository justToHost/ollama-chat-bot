import { Button } from "../ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === "dark" ? "light" : "dark"

  return (
    <Button
    aria-label={`Switch to ${nextTheme} mode`}
    onClick={toggleTheme}
    size="icon"
    type="button"
    variant="ghost"
    >
    {theme === "dark" ? (
      <Sun aria-hidden="true" />
    ) : (
      <Moon aria-hidden="true" />
    )}
  </Button>
  )
}
