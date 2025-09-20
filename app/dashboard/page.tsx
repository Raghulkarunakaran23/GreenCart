"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/layout/header"
import { useAppStore } from "@/lib/store"
import { ShoppingBag, Leaf, Award, TrendingUp, Settings } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { currentUser, isAuthenticated, cartItems, products } = useAppStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated || !currentUser) {
    return null
  }

  // Mock user stats
  const userStats = {
    totalOrders: 12,
    totalSpent: 487.5,
    avgEcoScore: 82,
    carbonSaved: 15.2,
    sustainabilityLevel: "Eco Champion",
  }

  const cartTotal = cartItems.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId)
    return total + (product ? product.price * item.quantity : 0)
  }, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {currentUser.name}!</h1>
          <p className="text-muted-foreground">Track your sustainable shopping journey and impact.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userStats.totalOrders}</div>
              <p className="text-xs text-muted-foreground">+2 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${userStats.totalSpent.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">+$89.50 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Eco Score</CardTitle>
              <Leaf className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{userStats.avgEcoScore}</div>
              <p className="text-xs text-muted-foreground">+5 points this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Carbon Saved</CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{userStats.carbonSaved}kg</div>
              <p className="text-xs text-muted-foreground">CO₂ equivalent</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Cart */}
            {cartItems.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Current Cart</CardTitle>
                  <CardDescription>
                    {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} • Total: ${cartTotal.toFixed(2)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {cartItems.slice(0, 3).map((item) => {
                      const product = products.find((p) => p.id === item.productId)
                      if (!product) return null

                      return (
                        <div key={item.productId} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${(product.price * item.quantity).toFixed(2)}</p>
                            <Badge variant="secondary" className="text-xs">
                              Eco: {product.ecoScore}
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                    {cartItems.length > 3 && (
                      <p className="text-sm text-muted-foreground">
                        +{cartItems.length - 3} more item{cartItems.length - 3 !== 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <Link href="/cart">
                      <Button className="w-full">View Cart & Checkout</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Sustainability Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Sustainability Journey</CardTitle>
                <CardDescription>Your progress towards becoming an eco champion</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Eco Champion Level</span>
                    <span className="text-sm text-muted-foreground">82/100</span>
                  </div>
                  <Progress value={82} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current Level</p>
                    <p className="font-medium text-primary">{userStats.sustainabilityLevel}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Next Level</p>
                    <p className="font-medium">Eco Master (90 points)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Purchased Organic Cotton T-Shirt</p>
                      <p className="text-xs text-muted-foreground">2 days ago • Eco Score: 85</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Added Bamboo Water Bottle to cart</p>
                      <p className="text-xs text-muted-foreground">1 week ago • Eco Score: 92</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Reviewed Solar Power Bank</p>
                      <p className="text-xs text-muted-foreground">2 weeks ago • 5 stars</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/products">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Browse Products
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
                <Link href="/orders">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Order History
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Sustainability Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Sustainability Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <Leaf className="h-5 w-5 text-primary mb-2" />
                    <p className="text-sm">
                      Look for products with eco-scores above 80 to maximize your environmental impact!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">Eco Warrior</p>
                      <p className="text-xs text-muted-foreground">10 sustainable purchases</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">Carbon Saver</p>
                      <p className="text-xs text-muted-foreground">Saved 15kg CO₂</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
