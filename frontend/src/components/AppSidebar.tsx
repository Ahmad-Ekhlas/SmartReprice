import { Link, useRouterState } from '@tanstack/react-router';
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
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { LayoutDashboard, Package, Sparkles, Scale, Settings, TrendingUp, Shield, Download, BarChart3, FileDown } from 'lucide-react';
import { useIsCallerAdmin } from '@/hooks/useQueries';

// Navigation menu items with icons and paths
const menuItems = [
  {
    title: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
    adminOnly: false,
  },
  {
    title: 'Products',
    path: '/products',
    icon: Package,
    adminOnly: false,
  },
  {
    title: 'Import Product',
    path: '/import',
    icon: Download,
    adminOnly: false,
  },
  {
    title: 'Optimizer',
    path: '/optimizer',
    icon: Sparkles,
    adminOnly: false,
  },
  {
    title: 'Analytics',
    path: '/analytics',
    icon: BarChart3,
    adminOnly: false,
  },
  {
    title: 'Data Export',
    path: '/export',
    icon: FileDown,
    adminOnly: false,
  },
  {
    title: 'Legal & Compliance',
    path: '/legal',
    icon: Scale,
    adminOnly: false,
  },
  {
    title: 'Settings',
    path: '/settings',
    icon: Settings,
    adminOnly: false,
  },
  {
    title: 'Admin Console',
    path: '/admin',
    icon: Shield,
    adminOnly: true,
  },
];

/**
 * Glassmorphism sidebar navigation component with role-based menu items and auto-close on link click
 */
export default function AppSidebar() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { data: isAdmin } = useIsCallerAdmin();
  const { setOpenMobile } = useSidebar();

  // Filter menu items based on admin status
  const visibleMenuItems = menuItems.filter(item => {
    if (item.adminOnly) {
      return isAdmin === true;
    }
    return true;
  });

  const handleLinkClick = () => {
    // Close mobile sidebar when a link is clicked
    setOpenMobile(false);
  };

  return (
    <Sidebar className="border-r bg-sidebar/95 backdrop-blur-xl supports-[backdrop-filter]:bg-sidebar/80 transition-all duration-300">
      {/* Sidebar header with branding */}
      <SidebarHeader className="border-b border-sidebar-border/50 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">SmartReprice</h2>
            <p className="text-xs text-muted-foreground">Pricing Optimizer</p>
          </div>
        </div>
      </SidebarHeader>
      
      {/* Navigation menu */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleMenuItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className="transition-all duration-200 hover:bg-sidebar-accent/80"
                      onClick={handleLinkClick}
                    >
                      <Link to={item.path}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      {/* Sidebar footer with version info */}
      <SidebarFooter className="border-t border-sidebar-border/50 p-4">
        <div className="text-xs text-muted-foreground">
          <p>Version 1.0.0</p>
          {isAdmin && (
            <p className="text-primary font-medium mt-1">Admin Access</p>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
