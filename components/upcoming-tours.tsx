"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Calendar, MapPin, Users, Clock, TrendingUp } from "lucide-react"
import { useUpcomingTours } from "@/hooks/use-dashboard"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const fallbackTours = [
  {
    id: "T-1001",
    name: "Char Dham Yatra",
    startDate: "Mar 20, 2025",
    duration: "12 days",
    location: "Uttarakhand",
    participants: 24,
    guide: "Rajesh Joshi",
    type: "pilgrimage",
  },
  {
    id: "T-1002",
    name: "Valley of Flowers Trek",
    startDate: "Mar 22, 2025",
    duration: "6 days",
    location: "Uttarakhand",
    participants: 12,
    guide: "Mohan Singh",
    type: "trek",
  },
  {
    id: "T-1003",
    name: "Goa Beach Package",
    startDate: "Mar 25, 2025",
    duration: "5 days",
    location: "Goa",
    participants: 18,
    guide: "Priya Nair",
    type: "domestic",
  },
  {
    id: "T-1004",
    name: "Kedarnath Trek",
    startDate: "Mar 28, 2025",
    duration: "7 days",
    location: "Uttarakhand",
    participants: 15,
    guide: "Vikram Rawat",
    type: "trek",
  },
  {
    id: "T-1005",
    name: "Rajasthan Heritage Tour",
    startDate: "Mar 30, 2025",
    duration: "8 days",
    location: "Rajasthan",
    participants: 20,
    guide: "Anita Sharma",
    type: "domestic",
  },
]

export function UpcomingTours() {
  const { data: tours, loading, error } = useUpcomingTours(5, 14)

  // Debug logging
  console.log('Upcoming Tours Debug:', { tours, loading, error })

  // Only use real data, no fallback to mock data
  const displayTours = tours || []

  const getTypeColor = (type: string) => {
    const normalizedType = type?.toLowerCase() || 'tour';
    if (normalizedType === 'trek') {
      return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900 dark:text-red-300';
    } else if (normalizedType === 'pilgrimage') {
      return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900 dark:text-orange-300';
    }
    return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300';
  };

  const getTypeIcon = (type: string) => {
    const normalizedType = type?.toLowerCase() || 'tour';
    if (normalizedType === 'trek') {
      return '🏔️';
    } else if (normalizedType === 'pilgrimage') {
      return '🛕';
    }
    return '✈️';
  };

  return (
    <ScrollArea className="h-[400px]">
      <div className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center h-[300px] text-slate-500 dark:text-slate-400">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-2"></div>
              <p className="text-sm">Loading tours...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-[300px] text-slate-500 dark:text-slate-400">
            <div className="text-center">
              <p className="text-sm text-red-600">Error loading tours</p>
              <p className="text-xs mt-1">Please check if backend is running</p>
            </div>
          </div>
        ) : displayTours.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px] text-slate-500 dark:text-slate-400">
            <div className="text-center">
              <p className="text-sm font-medium">No upcoming tours</p>
              <p className="text-xs mt-1">Tours will appear here when you have confirmed bookings</p>
            </div>
          </div>
        ) : (
          displayTours.map((tour: any) => (
            <div
              key={tour._id || tour.id}
              className="group relative rounded-xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 p-4 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer overflow-hidden"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getTypeIcon(tour.type)}</span>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                        {tour.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">#{tour.id || tour._id?.slice(-6)}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={`${getTypeColor(tour.type)} font-medium`}>
                    {tour.type || 'tour'}
                  </Badge>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 dark:bg-red-950">
                      <Calendar className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    </div>
                    <span>{tour.startDate || tour.start_date || "-"}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-900">
                      <Clock className="h-3.5 w-3.5 text-gray-700 dark:text-gray-400" />
                    </div>
                    <span>{tour.duration || "-"}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950">
                      <MapPin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <span>{tour.location || "-"}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
                      <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {tour.participants || 0} people
                    </span>
                  </div>
                  {tour.guide && (
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6 ring-2 ring-slate-100 dark:ring-slate-800">
                        <AvatarImage src="/placeholder.svg" alt={tour.guide} />
                        <AvatarFallback className="bg-gradient-to-br from-red-600 to-black text-white text-[10px] font-semibold">
                          {tour.guide.split(' ').map((n: string) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{tour.guide}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </ScrollArea>
  )
}

