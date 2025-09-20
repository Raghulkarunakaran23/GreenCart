"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Star, ThumbsUp, ThumbsDown } from "lucide-react"
import { useAppStore } from "@/lib/store"

interface ProductReviewProps {
  productId: string
}

export function ProductReview({ productId }: ProductReviewProps) {
  const { user } = useAppStore()
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState("")
  const [sustainabilityRating, setSustainabilityRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Reset form
    setRating(0)
    setReview("")
    setSustainabilityRating(0)
    setIsSubmitting(false)

    alert("Review submitted successfully!")
  }

  if (!user) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">Please log in to leave a review</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave a Review</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Overall Rating */}
          <div className="space-y-2">
            <Label>Overall Rating</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => setRating(star)} className="p-1">
                  <Star className={`h-6 w-6 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Sustainability Rating */}
          <div className="space-y-2">
            <Label>Sustainability Rating</Label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSustainabilityRating(1)}
                className={`p-2 rounded ${sustainabilityRating === 1 ? "bg-red-100 text-red-600" : "bg-gray-100"}`}
              >
                <ThumbsDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSustainabilityRating(2)}
                className={`p-2 rounded ${sustainabilityRating === 2 ? "bg-green-100 text-green-600" : "bg-gray-100"}`}
              >
                <ThumbsUp className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Review Text */}
          <div className="space-y-2">
            <Label htmlFor="review">Your Review</Label>
            <Textarea
              id="review"
              placeholder="Share your experience with this product..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={4}
            />
          </div>

          <Button type="submit" disabled={!rating || !review || isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
