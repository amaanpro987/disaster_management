
import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import { createPageUrl } from "@/utils";
import { 
  Home, 
  User, 
  Shield, 
  AlertTriangle, 
  BookOpen,
  Sparkles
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

const navigationItems = [
  {
    title: "Home",
    url: createPageUrl("Landing"),
    icon: Home,
  },
  {
    title: "Student Dashboard",
    url: createPageUrl("StudentDashboard"),
    icon: User,
  },
  {
    title: "Admin Dashboard",
    url: createPageUrl("AdminDashboard"),
    icon: Shield,
  },
  {
    title: "Emergency Response",
    url: createPageUrl("EmergencyResponse"),
    icon: AlertTriangle,
  },
  {
    title: "Resources",
    url: createPageUrl("Resources"),
    icon: BookOpen,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  const hideSidebar = ["Landing"].includes(currentPageName);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {hideSidebar ? (
        children
      ) : (
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <Sidebar className="border-r border-blue-100 bg-white/90 backdrop-blur-lg shadow-2xl">
              <SidebarHeader className="border-b border-blue-100 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="font-black text-xl text-gray-900">PrepareEd</h2>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Stay Safe & Ready
                    </p>
                  </div>
                </div>
              </SidebarHeader>
              
              <SidebarContent className="p-4">
                <SidebarGroup>
                  <SidebarGroupLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 py-3">
                    Navigation
                  </SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {navigationItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton 
                            asChild 
                            className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 rounded-2xl mb-2 ${
                              location.pathname === item.url ? 'bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 shadow-lg' : ''
                            }`}
                          >
                            <Link to={item.url} className="flex items-center gap-4 px-4 py-4">
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
 