"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { EcoScore } from "@/lib/types"
import { Leaf, Award, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface EcoScoreDisplayProps {
  ecoScore: EcoScore
  compact?: boolean
}

export function EcoScoreDisplay({ ecoScore, compact = false }: EcoScoreDisplayProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-orange-600"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Fair"
  }

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <Leaf className="h-5 w-5 text-primary" />
        <span className="font-semibold">Eco Score:</span>
        <Badge className={`${getScoreColor(ecoScore.overallScore)} bg-transparent border-current`}>
          {ecoScore.overallScore}/100
        </Badge>
        <span className="text-sm text-muted-foreground">({getScoreLabel(ecoScore.overallScore)})</span>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span>Sustainability Score</span>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Our eco-score evaluates products across multiple sustainability criteria</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Score */}
        <div className="text-center space-y-2">
          <div className={`text-4xl font-bold ${getScoreColor(ecoScore.overallScore)}`}>
            {ecoScore.overallScore}/100
          </div>
          <Badge variant="outline" className="text-lg px-4 py-1">
            <Award className="h-4 w-4 mr-2" />
            {getScoreLabel(ecoScore.overallScore)}
          </Badge>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Detailed Breakdown</h4>
          {ecoScore.criteria.map((criterion) => (
            <div key={criterion.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">{criterion.name}</span>
                <span className={`text-sm font-semibold ${getScoreColor(criterion.score)}`}>{criterion.score}/100</span>
              </div>
              <Progress value={criterion.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{criterion.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
