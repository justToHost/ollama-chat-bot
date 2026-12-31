import Navbar from "@/components/custom/NavBar"
import { SidebarTrigger } from "@/components/ui/sidebar"

export default function ChatNavbar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
      <SidebarTrigger aria-label="Toggle sidebar" />
      <span className="text-sm font-medium">TPMS Assistant</span>
      <div className="ml-auto">
        <Navbar />
      </div>
    </header>
  )
}
