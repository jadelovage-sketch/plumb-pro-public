

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  BarChart3,
  MessageSquare,
  Wrench,
  Users,
  FileText,
  DollarSign,
  MapPin,
  Calendar,
  CreditCard,
  Phone,
  Bell, 
  CalendarCheck,
  Navigation, // Added for GPS Tracking
  Route, // Added for Route Optimization
  Package // Added for Inventory Management
} from "lucide-react";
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
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const analyticsNav = [
  {
    title: "Overview",
    url: createPageUrl("Dashboard"),
    icon: BarChart3,
  },
  {
    title: "Business Insights",
    url: createPageUrl("BusinessInsights"),
    icon: BarChart3,
  }
];

const operationsNav = [
  {
    title: "Schedule",
    url: createPageUrl("Schedule"),
    icon: Calendar,
  },
  {
    title: "Jobs",
    url: createPageUrl("Jobs"),
    icon: Wrench,
  },
  {
    title: "Field Map",
    url: createPageUrl("FieldMap"),
    icon: MapPin,
  },
  {
    title: "Customers",
    url: createPageUrl("Customers"),
    icon: Users,
  },
  {
    title: "Communications",
    url: createPageUrl("Communications"),
    icon: MessageSquare,
  },
];

const fieldManagementNav = [
  {
    title: "Dispatch Board",
    url: createPageUrl("DispatchBoard"),
    icon: MapPin,
  },
  {
    title: "GPS Tracking",
    url: createPageUrl("GPSTracking"),
    icon: Navigation,
  },
  {
    title: "Technician Scorecard",
    url: createPageUrl("TechnicianScorecard"),
    icon: BarChart3,
  },
  {
    title: "Route Optimization",
    url: createPageUrl("RouteOptimization"),
    icon: Route,
  },
];

const operationsManagementNav = [
  {
    title: "Payroll Management",
    url: createPageUrl("PayrollManagement"),
    icon: DollarSign,
  },
  {
    title: "Customizable Reports",
    url: createPageUrl("CustomizableReports"),
    icon: FileText,
  },
  {
    title: "Inventory Management",
    url: createPageUrl("InventoryManagement"),
    icon: Package,
  },
];

const financialsNav = [
  {
    title: "Quotes",
    url: createPageUrl("Quotes"),
    icon: FileText,
  },
  {
    title: "Invoices",
    url: createPageUrl("Invoices"),
    icon: DollarSign,
  },
  {
    title: "Billing",
    url: createPageUrl("Billing"),
    icon: CreditCard,
  },
];

const techNav = [
  {
    title: "Tech App",
    url: createPageUrl("TechApp"),
    icon: Phone,
  }
]

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  const renderNavGroup = (title, items) => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2">
        {title}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                asChild 
                className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 rounded-xl mb-1 ${
                  location.pathname === item.url 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:text-white shadow-lg' 
                    : 'text-slate-600'
                }`}
              >
                <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <SidebarProvider>
      <style>
        {`
          :root {
            --primary: 30 64 175;
            --primary-foreground: 255 255 255;
            --secondary: 249 115 22;
            --secondary-foreground: 255 255 255;
            --muted: 248 250 252;
            --muted-foreground: 100 116 139;
            --accent: 241 245 249;
            --accent-foreground: 15 23 42;
          }
        `}
      </style>
      <div className="min-h-screen flex w-full bg-slate-50">
        <Sidebar className="border-r border-slate-200 bg-white">
          <SidebarHeader className="border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-lg">PlumbPro</h2>
                <p className="text-xs text-slate-500">Business Management</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            {renderNavGroup("Analytics", analyticsNav)}
            {renderNavGroup("Operations", operationsNav)}
            {renderNavGroup("Field Management", fieldManagementNav)}
            {renderNavGroup("Operations Management", operationsManagementNav)}
            {renderNavGroup("Financials", financialsNav)}
            {renderNavGroup("Field Tools", techNav)}
          </SidebarContent>

          <SidebarFooter className="border-t border-slate-100 p-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
              <div className="w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center">
                <span className="text-slate-600 font-semibold text-sm">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 text-sm truncate">Admin User</p>
                <p className="text-xs text-slate-500 truncate">Premium Plan</p>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white border-b border-slate-200 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-slate-100 p-2 rounded-xl transition-colors duration-200" />
              <h1 className="text-xl font-bold text-slate-900">PlumbPro</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto bg-slate-100">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

