"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useRecentBookings } from "@/hooks/use-dashboard"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MoreVertical, Eye, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const fallbackBookings = [
  {
    id: "B-1234",
    customerName: "Rahul Sharma",
    customerAvatar: "/placeholder.svg?height=40&width=40",
    customerInitials: "RS",
    packageName: "Manali Adventure",
    date: "Mar 15, 2025",
    amount: "₹24,500",
    status: "confirmed",
  },
  {
    id: "B-1235",
    customerName: "Priya Patel",
    customerAvatar: "/placeholder.svg?height=40&width=40",
    customerInitials: "PP",
    packageName: "Char Dham Yatra",
    date: "Mar 14, 2025",
    amount: "₹45,000",
    status: "confirmed",
  },
  {
    id: "B-1236",
    customerName: "Amit Kumar",
    customerAvatar: "/placeholder.svg?height=40&width=40",
    customerInitials: "AK",
    packageName: "Valley of Flowers Trek",
    date: "Mar 14, 2025",
    amount: "₹18,750",
    status: "pending",
  },
  {
    id: "B-1237",
    customerName: "Neha Singh",
    customerAvatar: "/placeholder.svg?height=40&width=40",
    customerInitials: "NS",
    packageName: "Kedarnath Trek",
    date: "Mar 13, 2025",
    amount: "₹32,000",
    status: "confirmed",
  },
  {
    id: "B-1238",
    customerName: "Vikram Malhotra",
    customerAvatar: "/placeholder.svg?height=40&width=40",
    customerInitials: "VM",
    packageName: "Goa Beach Package",
    date: "Mar 12, 2025",
    amount: "₹15,800",
    status: "confirmed",
  },
]

export function RecentBookings() {
  const { data: bookings, loading, error } = useRecentBookings(10)

  // Debug logging
  console.log('Recent Bookings Debug:', { bookings, loading, error })

  // Only use real data, no fallback to mock data
  const displayBookings = bookings || []

  const getStatusColor = (status: string) => {
    const normalizedStatus = status?.toLowerCase() || '';
    if (normalizedStatus.includes('confirmed')) {
      return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-300 dark:border-emerald-800';
    } else if (normalizedStatus.includes('pending')) {
      return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900 dark:text-amber-300 dark:border-amber-800';
    } else if (normalizedStatus.includes('cancelled')) {
      return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900 dark:text-red-300 dark:border-red-800';
    }
    return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  };

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
      {loading ? (
        <div className="flex items-center justify-center h-[300px] text-slate-500 dark:text-slate-400">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-2"></div>
            <p className="text-sm">Loading bookings...</p>
          </div>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center h-[300px] text-slate-500 dark:text-slate-400">
          <div className="text-center">
            <p className="text-sm text-red-600">Error loading bookings</p>
            <p className="text-xs mt-1">Please check if backend is running</p>
          </div>
        </div>
      ) : displayBookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[300px] text-slate-500 dark:text-slate-400">
          <div className="text-center">
            <p className="text-sm font-medium">No bookings found</p>
            <p className="text-xs mt-1">Create a booking to see it here</p>
          </div>
        </div>
      ) : (
        <ScrollArea className="h-[400px]">
          <Table>
            <TableHeader className="bg-slate-50 dark:bg-slate-900">
              <TableRow className="border-slate-200 dark:border-slate-800">
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Customer</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Package</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Date</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Amount</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Status</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayBookings.map((booking: any, index: number) => (
                <TableRow 
                  key={booking._id || booking.id}
                  className="border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 ring-2 ring-slate-100 dark:ring-slate-800">
                        <AvatarImage 
                          src={booking.customerAvatar || "/placeholder.svg?height=36&width=36"} 
                          alt={booking.customer?.name || booking.customerName} 
                        />
                        <AvatarFallback className="bg-gradient-to-br from-red-600 to-black text-white text-xs font-semibold">
                          {booking.customer?.name?.split(" ").map((n: string) => n[0]).join("") || booking.customerInitials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {booking.customer?.name || booking.customerName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          #{booking.bookingId || booking.id}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {booking.package?.name || booking.packageName}
                    </p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {booking.travelDate || booking.date}
                    </p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {booking.amount ? `₹${booking.amount}` : booking.amount}
                    </p>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline"
                      className={`${getStatusColor(booking.status)} font-medium`}
                    >
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      )}
    </div>
  )
}

