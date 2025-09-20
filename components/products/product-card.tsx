"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/store"
import type { Product } from "@/lib/types"
import { ShoppingCart, Leaf, Award } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false)
  const addToCart = useAppStore((state) => state.addToCart)

  const handleAddToCart = async () => {
    setIsLoading(true)
    addToCart(product.id, 1)
    setTimeout(() => setIsLoading(false), 500)
  }

  const getEcoScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-yellow-500"
    return "bg-orange-500"
  }

  const getEcoScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Fair"
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <div className="relative overflow-hidden rounded-t-lg">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={200}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </Link>
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <Badge className={`${getEcoScoreColor(product.ecoScore)} text-white`}>
            <Leaf className="h-3 w-3 mr-1" />
            {product.ecoScore}
          </Badge>
          {product.certifications.length > 0 && (
            <Badge variant="secondary" className="bg-white/90">
              <Award className="h-3 w-3 mr-1" />
              Certified
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <Link href={`/products/${product.id}`}>
              <h3 className="font-semibold text-lg hover:text-primary transition-colors line-clamp-2">
                {product.name}
              </h3>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{product.brand}</span>
            <Badge variant="outline">{product.category}</Badge>
          </div>

          <div className="flex flex-wrap gap-1">
            {product.sustainabilityFeatures.slice(0, 2).map((feature) => (
              <Badge key={feature} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
            {product.sustainabilityFeatures.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{product.sustainabilityFeatures.length - 2} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground">Eco Score: {getEcoScoreLabel(product.ecoScore)}</span>
        </div>

        <Button onClick={handleAddToCart} disabled={!product.inStock || isLoading} size="sm">
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isLoading ? "Adding..." : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
