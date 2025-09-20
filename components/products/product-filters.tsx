"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useAppStore } from "@/lib/store"
import { ChevronDown, Filter, X } from "lucide-react"

interface ProductFiltersProps {
  onFiltersChange: (filters: any) => void
}

export function ProductFilters({ onFiltersChange }: ProductFiltersProps) {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useAppStore()
  const [localSearch, setLocalSearch] = useState(searchQuery)
  const [priceRange, setPriceRange] = useState([0, 200])
  const [ecoScoreRange, setEcoScoreRange] = useState([0, 100])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const categories = ["All", "Clothing", "Home & Kitchen", "Electronics", "Accessories"]
  const sustainabilityFeatures = [
    "Organic Cotton",
    "Fair Trade",
    "Carbon Neutral Shipping",
    "Bamboo Material",
    "Reusable",
    "BPA-Free",
    "Solar Powered",
    "Recyclable Materials",
    "Energy Efficient",
    "Recycled Materials",
    "Lifetime Warranty",
    "Water Resistant",
  ]

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchQuery(localSearch)
    applyFilters()
  }

  const handleFeatureToggle = (feature: string) => {
    const updated = selectedFeatures.includes(feature)
      ? selectedFeatures.filter((f) => f !== feature)
      : [...selectedFeatures, feature]
    setSelectedFeatures(updated)
  }

  const applyFilters = () => {
    onFiltersChange({
      searchQuery: localSearch,
      category: selectedCategory,
      priceRange,
      ecoScoreRange,
      sustainabilityFeatures: selectedFeatures,
    })
  }

  const clearFilters = () => {
    setLocalSearch("")
    setSearchQuery("")
    setSelectedCategory("all")
    setPriceRange([0, 200])
    setEcoScoreRange([0, 100])
    setSelectedFeatures([])
    onFiltersChange({
      searchQuery: "",
      category: "all",
      priceRange: [0, 200],
      ecoScoreRange: [0, 100],
      sustainabilityFeatures: [],
    })
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="space-y-2">
        <Label htmlFor="search">Search Products</Label>
        <div className="flex gap-2">
          <Input
            id="search"
            type="search"
            placeholder="Search sustainable products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
          <Button type="submit" size="sm">
            Search
          </Button>
        </div>
      </form>

      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category === "All" ? "all" : category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Advanced Filters */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="outline" className="w-full justify-between bg-transparent">
            <span className="flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </span>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 mt-4">
          {/* Price Range */}
          <div className="space-y-2">
            <Label>
              Price Range: ${priceRange[0]} - ${priceRange[1]}
            </Label>
            <Slider value={priceRange} onValueChange={setPriceRange} max={200} step={5} className="w-full" />
          </div>

          {/* Eco Score Range */}
          <div className="space-y-2">
            <Label>
              Eco Score: {ecoScoreRange[0]} - {ecoScoreRange[1]}
            </Label>
            <Slider value={ecoScoreRange} onValueChange={setEcoScoreRange} max={100} step={5} className="w-full" />
          </div>

          {/* Sustainability Features */}
          <div className="space-y-2">
            <Label>Sustainability Features</Label>
            <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto">
              {sustainabilityFeatures.map((feature) => (
                <div key={feature} className="flex items-center space-x-2">
                  <Checkbox
                    id={feature}
                    checked={selectedFeatures.includes(feature)}
                    onCheckedChange={() => handleFeatureToggle(feature)}
                  />
                  <Label htmlFor={feature} className="text-sm">
                    {feature}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Apply/Clear Buttons */}
      <div className="flex gap-2">
        <Button onClick={applyFilters} className="flex-1">
          Apply Filters
        </Button>
        <Button onClick={clearFilters} variant="outline">
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
