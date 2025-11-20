"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Package,
  Users,
  Mountain,
  Compass,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  Mail,
  User2,
  Book,
  ComponentIcon,
  Library,
  Rss,
  Tag,
  Briefcase,
  FileText,
  Bell,
  Sparkles,
  Search,
  ChevronRight,
  Home,
  TrendingUp
} from "lucide-react";
import { OpenDoorLogo } from "./open-door-logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ModeToggle } from "./mode-toggle";
import { NotificationBell } from "./notification-bell";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast"; // ✅ Snackbar for notifications

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setTimeout(() => {
        router.push("/login");
      }, 500); // ✅ Delay to avoid flicker
    } else {
      setIsAuthenticated(true);
    }
  }, []);

  // Sidebar Navigation Routes
  const routes = useMemo(() => [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Bookings",
      href: "/dashboard/bookings",
      icon: Calendar,
    },
    {
      title: "Packages",
      href: "/dashboard/packages",
      icon: Package,
    },
    {
      title: "Blogs",
      href: "/dashboard/blogs",
      icon: FileText,
    },
    {
      title: "Leads",
      href: "/dashboard/leads",
      icon: Book,
    },
    {
      title: "Customers",
      href: "/dashboard/customers",
      icon: User2,
    },
    {
      title: "Jobs & Applications",
      href: "/dashboard/jobs",
      icon: Briefcase,
    },
   
    { href: "/dashboard/categories", icon: Tag, title: "Categories" },
    { href: "/dashboard/coupons", icon: ComponentIcon, title: "Coupons" },
    { href: "/dashboard/ads", icon: Rss, title: "Ads" },
    { href: "/dashboard/notifications", icon: Bell, title: "Notifications" },
    { href: "/dashboard/notification-test", icon: Bell, title: "Notification Test" },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    }
  ], [pathname]);

  // ✅ Check active route
  const isActive = (href: string, exact = false) => exact ? pathname === href : pathname.startsWith(href);

  // ✅ Logout Function
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    toast.success("Logged out successfully!");
    router.push("/login");
  };

  // ✅ Redirect to login page if not authenticated
  if (!isAuthenticated) return null; // 👈 Prevents flicker while checking auth

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-red-500/10 via-red-600/10 to-black/10">
          <div className="flex items-center gap-3">
            <img 
              src="/dream-go-logo.jpg" 
              alt="Dream Go India Logo" 
              className="h-12 w-12 rounded-full object-cover ring-2 ring-red-500/50 shadow-lg"
            />
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-red-600 to-black bg-clip-text text-transparent">Dream Go India</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Admin Portal</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Admin Profile Card */}
        <div className="m-4 p-4 rounded-xl bg-gradient-to-br from-red-50 to-gray-100 dark:from-red-950/50 dark:to-black border border-red-200 dark:border-red-800">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-black rounded-full blur opacity-75"></div>
              <Avatar className="relative h-12 w-12 ring-2 ring-white dark:ring-slate-900">
                <AvatarImage src="/placeholder.svg?height=48&width=48" alt="Admin" />
                <AvatarFallback className="bg-gradient-to-br from-red-600 to-black text-white font-bold text-lg">AD</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-white dark:border-slate-900"></div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-900 dark:text-white">Admin User</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate">admin@dreamgoindia.com</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent hover:scrollbar-thumb-slate-400 dark:hover:scrollbar-thumb-slate-600">
          <div className="space-y-1">
            {routes.map((route) => {
              const isRouteActive = isActive(route.href);
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300 ease-out ${
                    isRouteActive
                      ? "bg-gradient-to-r from-red-600 to-black text-white shadow-lg shadow-red-500/50 scale-[1.02]"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-red-600 dark:hover:text-red-400 hover:translate-x-1"
                  }`}
                >
                  {/* Active indicator bar */}
                  {isRouteActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full animate-in slide-in-from-left duration-300 ease-out" />
                  )}
                  
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300 ease-out ${
                    isRouteActive
                      ? "bg-white/20 scale-110"
                      : "bg-slate-100 dark:bg-slate-800 group-hover:bg-red-100 dark:group-hover:bg-red-900/50 group-hover:scale-105"
                  }`}>
                    <route.icon className={`h-5 w-5 transition-transform duration-300 ease-out ${isRouteActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                  </div>
                  <span className="flex-1">{route.title}</span>
                  {isRouteActive && (
                    <ChevronRight className="h-4 w-4 animate-in slide-in-from-left duration-500 ease-out" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Logout Button */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-4">
          <Button
            variant="outline"
            className="w-full justify-start gap-3 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/50 dark:hover:text-red-300"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-72">
        {/* Top Header */}
        <header className="sticky top-0 z-40 h-20 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
          <div className="flex h-full items-center justify-between px-6">
            {/* Left Section - Mobile Menu & Search */}
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  type="search"
                  placeholder="Search anything..."
                  className="w-80 pl-10 bg-slate-100 dark:bg-slate-800 border-none focus-visible:ring-red-500"
                />
              </div>
            </div>

            {/* Right Section - Actions */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/50 border border-emerald-200 dark:border-emerald-800">
                <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Revenue: ₹2.4M</span>
              </div>
              <NotificationBell isAdmin={true} />
              <ModeToggle />
              <Avatar className="h-10 w-10 ring-2 ring-indigo-500/20">
                <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Admin" />
                <AvatarFallback className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold">AD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-950 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
