import { AppSidebar } from "@/components/ui/app-sidebar"
import ChatNavbar from "@/components/ChatNavbar"
import { SidebarProvider } from "@/components/ui/sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex min-h-svh min-w-0 flex-1 flex-col bg-background">
        <ChatNavbar />
        {children}
      </main>
    </SidebarProvider>
  )
}
