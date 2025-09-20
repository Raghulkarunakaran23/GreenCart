"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { MessageSquare, Send } from "lucide-react"

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState("")
  const [category, setCategory] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setFeedback("")
    setCategory("")
    setIsSubmitting(false)

    alert("Feedback submitted successfully! Thank you for helping us improve.")
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Share Your Feedback</h1>
        <p className="text-muted-foreground">Help us improve GreenCart and make sustainable shopping even better.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Your Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select feedback category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Feedback</SelectItem>
                  <SelectItem value="bug">Bug Report</SelectItem>
                  <SelectItem value="feature">Feature Request</SelectItem>
                  <SelectItem value="product">Product Suggestion</SelectItem>
                  <SelectItem value="sustainability">Sustainability Ideas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="feedback">Your Message</Label>
              <Textarea
                id="feedback"
                placeholder="Tell us what you think, report issues, or suggest improvements..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={6}
                required
              />
            </div>

            <Button type="submit" disabled={!feedback || !category || isSubmitting} className="w-full">
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Feedback
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Recent Feedback */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent Community Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="font-medium">Sarah M.</p>
              <p className="text-sm text-muted-foreground mb-2">Feature Request</p>
              <p className="text-sm">"Would love to see more local sustainable brands featured!"</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="font-medium">Alex K.</p>
              <p className="text-sm text-muted-foreground mb-2">General Feedback</p>
              <p className="text-sm">"The eco-score feature is amazing! It really helps me make better choices."</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <p className="font-medium">Jamie L.</p>
              <p className="text-sm text-muted-foreground mb-2">Sustainability Ideas</p>
              <p className="text-sm">"Could we add a carbon footprint calculator for shipping options?"</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
