"use client"

import { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"
import DashboardLayout from "./dashboard-layout"

interface PageTemplateProps {
  title: string
  description?: string
  actionLabel?: string
  onActionClick?: () => void
  showAction?: boolean
  children: ReactNode
  headerActions?: ReactNode
}

export function PageTemplate({
  title,
  description,
  actionLabel = "Add New",
  onActionClick,
  showAction = true,
  children,
  headerActions
}: PageTemplateProps) {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        {/* Animated Header */}
        <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-500 ease-out">
          <div>
            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-600 via-red-700 to-black bg-clip-text text-transparent">
              {title}
            </h2>
            {description && (
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                {description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {headerActions}
            {showAction && onActionClick && (
              <Button 
                onClick={onActionClick}
                className="bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-zinc-900 transition-all duration-300 ease-out hover:scale-105"
              >
                <Plus className="mr-2 h-4 w-4" />
                {actionLabel}
              </Button>
            )}
          </div>
        </div>

        {/* Content with animation */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
          {children}
        </div>
      </div>
    </DashboardLayout>
  )
}

interface AnimatedCardProps {
  title: string
  description?: string
  children: ReactNode
  headerActions?: ReactNode
}

export function AnimatedCard({ title, description, children, headerActions }: AnimatedCardProps) {
  return (
    <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 ease-out">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">{title}</CardTitle>
            {description && <CardDescription className="mt-1">{description}</CardDescription>}
          </div>
          {headerActions}
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}
