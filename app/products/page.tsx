"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "@/components/products/product-card"
import { ProductFilters } from "@/components/products/product-filters"
import { Header } from "@/components/layout/header"
import { useAppStore } from "@/lib/store"
import type { Product } from "@/lib/types"

export default function ProductsPage() {
  const { products } = useAppStore()
  const [filters, setFilters] = useState({
    searchQuery: "",
    category: "",
    priceRange: [0, 200],
    ecoScoreRange: [0, 100],
    sustainabilityFeatures: [],
  })

  const filteredProducts = useMemo(() => {
    return products.filter((product: Product) => {
      // Search query filter
      if (
        filters.searchQuery &&
        !product.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(filters.searchQuery.toLowerCase())
      ) {
        return false
      }

      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false
      }

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false
      }

      // Eco score filter
      if (product.ecoScore < filters.ecoScoreRange[0] || product.ecoScore > filters.ecoScoreRange[1]) {
        return false
      }

      // Sustainability features filter
      if (filters.sustainabilityFeatures.length > 0) {
        const hasFeature = filters.sustainabilityFeatures.some((feature: string) =>
          product.sustainabilityFeatures.includes(feature),
        )
        if (!hasFeature) return false
      }

      return true
    })
  }, [products, filters])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="text-xl font-semibold mb-4">Filters</h2>
              <ProductFilters onFiltersChange={setFilters} />
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold">Sustainable Products</h1>
              <p className="text-muted-foreground">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No products found matching your criteria.</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
