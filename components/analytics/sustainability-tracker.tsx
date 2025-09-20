"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Leaf, Recycle, Zap, Droplets } from "lucide-react"

interface SustainabilityTrackerProps {
  userId?: string
}

export function SustainabilityTracker({ userId }: SustainabilityTrackerProps) {
  // Mock data - in real app this would come from user's purchase history
  const sustainabilityMetrics = {
    carbonSaved: 45.2, // kg CO2
    waterSaved: 1250, // liters
    wasteReduced: 8.7, // kg
    renewableEnergy: 78, // percentage
    monthlyGoal: 50, // kg CO2
    achievements: [
      { name: "Eco Warrior", description: "Saved 40kg CO2 this month", icon: Leaf },
      { name: "Water Saver", description: "Saved 1000L water", icon: Droplets },
      { name: "Waste Reducer", description: "Reduced 5kg waste", icon: Recycle },
    ],
  }

  const progressPercentage = (sustainabilityMetrics.carbonSaved / sustainabilityMetrics.monthlyGoal) * 100

  return (
    <div className="space-y-6">
      {/* Monthly Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-green-600" />
            Monthly Sustainability Goal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Carbon Saved</span>
              <span>
                {sustainabilityMetrics.carbonSaved}kg / {sustainabilityMetrics.monthlyGoal}kg CO₂
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <p className="text-sm text-muted-foreground">
              {progressPercentage > 100
                ? "Goal exceeded!"
                : `${(sustainabilityMetrics.monthlyGoal - sustainabilityMetrics.carbonSaved).toFixed(1)}kg to go`}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Impact Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{sustainabilityMetrics.carbonSaved}kg</p>
                <p className="text-xs text-muted-foreground">CO₂ Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{sustainabilityMetrics.waterSaved}L</p>
                <p className="text-xs text-muted-foreground">Water Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Recycle className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{sustainabilityMetrics.wasteReduced}kg</p>
                <p className="text-xs text-muted-foreground">Waste Reduced</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{sustainabilityMetrics.renewableEnergy}%</p>
                <p className="text-xs text-muted-foreground">Renewable</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sustainabilityMetrics.achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Icon className="h-6 w-6 text-green-600" />
                  <div className="flex-1">
                    <p className="font-medium">{achievement.name}</p>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                  <Badge variant="secondary">New</Badge>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
