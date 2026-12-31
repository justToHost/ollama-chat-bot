
import tpmsLogo from "@/assets/tpms_logo.webp"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { CirclePlus, Languages, Plus } from "lucide-react"

type AppSidebarProps = {
  onNewChat?: () => void
  onAddQuestion?: () => void
}

export function AppSidebar({ onNewChat, onAddQuestion } : AppSidebarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg" tooltip="TPMS">
                    <img src={tpmsLogo} alt="" className="size-8 object-contain" />
                    <span className="text-base font-semibold">TPMS</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
                     <SidebarMenuItem>
                       <SidebarMenuButton onClick={onNewChat} tooltip="New chat">
                         <Plus />
                         <span>New chat</span>
                       </SidebarMenuButton>
                     </SidebarMenuItem>

                     <SidebarMenuItem>
                       <SidebarMenuButton onClick={onAddQuestion} tooltip="Add new question">
                         <CirclePlus />
                         <span>Add new question</span>
                       </SidebarMenuButton>
                     </SidebarMenuItem>
                   </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="space-y-2 px-2 py-2 group-data-[collapsible=icon]:hidden">
                 <label
                   htmlFor="sidebar-language"
                   className="flex items-center gap-2 text-xs text-sidebar-foreground/70"
                 >
                   <Languages className="size-4" />
                   Language
                 </label>
                 <select
                   id="sidebar-language"
                   defaultValue="prs"
                   className="h-9 w-full rounded-md border border-sidebar-border bg-sidebar px-3 text-sm text-sidebar-foreground outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                 >
                   <option value="prs">Dari</option>
                   <option value="ps">Pashto</option>
                   <option value="en">English</option>
                 </select>
               </div>
      </SidebarFooter>
    </Sidebar>
  )
}
