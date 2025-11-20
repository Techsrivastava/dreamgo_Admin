"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays, Users, Package, Mountain, Compass, TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight, Eye, BarChart3, Activity, Clock, MapPin } from "lucide-react"
import DashboardLayout from "./dashboard-layout"
import { RecentBookings } from "./recent-bookings"
import { UpcomingTours } from "./upcoming-tours"
import { useEffect, useState } from "react"
import { useDashboardStats, usePerformanceMetrics } from "@/hooks/use-dashboard"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"

export default function DashboardView() {
  const { data: stats, loading: statsLoading } = useDashboardStats()
  const { data: performance, loading: perfLoading } = usePerformanceMetrics()
  
  const loading = statsLoading || perfLoading

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-600 via-red-700 to-black bg-clip-text text-transparent">Dashboard Overview</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Welcome back! Here's what's happening with your business today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <CalendarDays className="h-4 w-4" />
              <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <Button className="bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-zinc-900">
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
          {/* Total Revenue Card */}
          <Card className="border-none shadow-lg bg-gradient-to-br from-red-600 to-black text-white overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-white/90">Total Revenue</CardTitle>
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <DollarSign className="h-4 w-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ₹{loading || !stats ? "0" : (stats.revenue.totalRevenue / 100000).toFixed(1)}L
              </div>
              <div className="flex items-center gap-1 mt-2">
                {performance?.growth?.revenue >= 0 ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                <span className="text-xs text-white/90">
                  {performance?.growth?.revenue || 0}% from last month
                </span>
              </div>
              <div className="mt-3">
                <Progress value={75} className="h-1 bg-white/20" />
              </div>
            </CardContent>
          </Card>

          {/* Total Bookings Card */}
          <Card className="border-none shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Bookings</CardTitle>
                <div className="p-2 bg-red-50 dark:bg-red-950 rounded-lg">
                  <Package className="h-4 w-4 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">
                {loading || !stats ? 0 : stats.overview.totalBookings}
              </div>
              <div className="flex items-center gap-1 mt-2">
                {performance?.growth?.bookings >= 0 ? (
                  <TrendingUp className="h-3 w-3 text-emerald-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-600" />
                )}
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {performance?.growth?.bookings || 0}% from last month
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Total Packages Card */}
          <Card className="border-none shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Packages</CardTitle>
                <div className="p-2 bg-amber-50 dark:bg-amber-950 rounded-lg">
                  <Compass className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">
                {loading || !stats ? 0 : stats.overview.totalPackages}
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-emerald-600" />
                <span className="text-xs text-slate-600 dark:text-slate-400">Active packages</span>
              </div>
            </CardContent>
          </Card>

          {/* Total Customers Card */}
          <Card className="border-none shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Customers</CardTitle>
                <div className="p-2 bg-green-50 dark:bg-green-950 rounded-lg">
                  <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">
                {loading || !stats ? 0 : stats.overview.totalCustomers}
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-emerald-600" />
                <span className="text-xs text-slate-600 dark:text-slate-400">Registered users</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-7 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out delay-150">
          {/* Recent Bookings Table */}
          <Card className="col-span-4 border-none shadow-lg hover:shadow-xl transition-all duration-300 ease-out">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold">Recent Bookings</CardTitle>
                  <CardDescription className="mt-1">Latest 248 bookings from your customers</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                  <Activity className="h-3 w-3 mr-1" />
                  Live
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <RecentBookings />
            </CardContent>
          </Card>

          {/* Upcoming Tours & Activity */}
          <div className="col-span-3 space-y-6">
            {/* Upcoming Tours Card */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 ease-out">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold">Upcoming Tours</CardTitle>
                  <Badge variant="outline" className="border-red-200 text-red-700 dark:border-red-800 dark:text-red-300">
                    Next 14 Days
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <UpcomingTours />
              </CardContent>
            </Card>

            {/* Quick Stats Card */}
            <Card className="border-none shadow-lg bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Quick Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Total Views</p>
                      <p className="text-lg font-bold">12.5K</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                    +15%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Active Users</p>
                      <p className="text-lg font-bold">3,842</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                    +8%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-lg">
                      <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Avg. Duration</p>
                      <p className="text-lg font-bold">5.2 days</p>
                    </div>
                  </div>
                  <Badge className="bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                    Stable
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Popular Destinations */}
        <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 ease-out animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out delay-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold">Popular Destinations</CardTitle>
                <CardDescription className="mt-1">Top performing tour locations this month</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { name: 'Kedarnath', bookings: 245, growth: 23, color: 'from-blue-500 to-cyan-500', delay: 'delay-[100ms]' },
                { name: 'Valley of Flowers', bookings: 189, growth: 18, color: 'from-purple-500 to-pink-500', delay: 'delay-[200ms]' },
                { name: 'Char Dham Yatra', bookings: 312, growth: 31, color: 'from-amber-500 to-orange-500', delay: 'delay-[300ms]' },
              ].map((destination) => (
                <div key={destination.name} className={`p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out ${destination.delay}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${destination.color}`}>
                      <MapPin className="h-4 w-4 text-white" />
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                      +{destination.growth}%
                    </Badge>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{destination.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{destination.bookings} bookings</p>
                  <Progress value={destination.growth * 3} className="mt-3 h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

