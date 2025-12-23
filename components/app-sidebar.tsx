"use client"

import * as React from "react"
import {
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconReceipt,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
  IconCirclePlusFilled,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "User",
    email: "user@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      label: "General",
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
          icon: IconDashboard,
        },
      ]
    },
    {
      label: "POS System",
      items: [
        {
          title: "Cashier (POS)",
          url: "/cashier",
          icon: IconReceipt,
        },
        {
          title: "Menu Items",
          url: "/menu-items",
          icon: IconListDetails,
        },
        {
          title: "Sales Data",
          url: "/sales",
          icon: IconChartBar,
        },
      ]
    },
    {
      label: "Inventory Management",
      items: [
        {
          title: "Stock List",
          url: "/inventory/data",
          icon: IconDatabase,
        },
        {
          title: "Stock In (Restock)",
          url: "/inventory/ingoing",
          icon: IconCirclePlusFilled, // Changed icon for variety
        },
        {
          title: "Stock Out (Usage)",
          url: "/inventory/outgoing",
          icon: IconReport, // Changed icon
        },
      ]
    }
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">Acme Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
