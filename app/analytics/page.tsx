"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SustainabilityTracker } from "@/components/analytics/sustainability-tracker"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, ShoppingBag, Leaf } from "lucide-react"

export default function AnalyticsPage() {
  // Mock analytics data
  const platformStats = {
    totalUsers: 12450,
    sustainableProducts: 3200,
    carbonSaved: 15600, // kg CO2
    monthlyGrowth: 23.5, // percentage
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Platform Analytics</h1>
        <p className="text-muted-foreground">Track our collective impact on sustainability and platform growth.</p>
      </div>

      {/* Platform Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{platformStats.totalUsers.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Active Users</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{platformStats.sustainableProducts.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Sustainable Products</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{platformStats.carbonSaved.toLocaleString()}kg</p>
                <p className="text-xs text-muted-foreground">Total CO₂ Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-orange-600" />
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold">+{platformStats.monthlyGrowth}%</p>
                <Badge variant="secondary">Growth</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Monthly Growth</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Personal Sustainability Tracker */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Your Sustainability Impact</h2>
        <SustainabilityTracker />
      </div>

      {/* Community Impact */}
      <Card>
        <CardHeader>
          <CardTitle>Community Impact This Month</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">2,340kg</p>
              <p className="text-sm text-muted-foreground">CO₂ Saved by Community</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">45,600L</p>
              <p className="text-sm text-muted-foreground">Water Conserved</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-600">890kg</p>
              <p className="text-sm text-muted-foreground">Waste Reduced</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
