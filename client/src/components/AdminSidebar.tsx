import { LayoutDashboard, Plus, Play, Library, BarChart3 } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";

const menuItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard, testId: "link-admin-dashboard" },
  { title: "Create Quiz", url: "/admin/create", icon: Plus, testId: "link-create-quiz" },
  { title: "Active Sessions", url: "/admin/sessions", icon: Play, testId: "link-active-sessions" },
  { title: "Quiz Library", url: "/admin/library", icon: Library, testId: "link-quiz-library" },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3, testId: "link-analytics" },
];

export function AdminSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <h1 className="text-2xl font-display font-bold text-primary">QuizLive</h1>
        <p className="text-sm text-muted-foreground">Admin Dashboard</p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url} data-testid={item.testId}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
