export interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin"
  createdAt: Date
  preferences?: {
    sustainabilityFocus: string[]
    priceRange: [number, number]
  }
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  category: string
  brand: string
  ecoScore: number // 1-100 sustainability score
  sustainabilityFeatures: string[]
  certifications: string[]
  inStock: boolean
  createdAt: Date
  updatedAt: Date
}

export interface EcoScore {
  productId: string
  overallScore: number
  carbonFootprint: number
  recyclability: number
  ethicalSourcing: number
  packaging: number
  durability: number
  criteria: {
    name: string
    score: number
    description: string
  }[]
}

export interface UserFeedback {
  id: string
  userId: string
  productId: string
  rating: number
  comment: string
  sustainabilityRating: number
  createdAt: Date
}

export interface CartItem {
  productId: string
  quantity: number
  addedAt: Date
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalAmount: number
  status: "pending" | "confirmed" | "shipped" | "delivered"
  createdAt: Date
  shippingAddress: string
}
