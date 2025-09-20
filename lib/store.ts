"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product, User, CartItem } from "./types"
import { mockProducts, mockUsers } from "./mock-data"

interface AppState {
  // User state
  currentUser: User | null
  isAuthenticated: boolean

  // Product state
  products: Product[]
  searchQuery: string
  selectedCategory: string

  // Cart state
  cartItems: CartItem[]

  // Actions
  setUser: (user: User | null) => void
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  setSearchQuery: (query: string) => void
  setSelectedCategory: (category: string) => void
  addToCart: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentUser: null,
      isAuthenticated: false,
      products: mockProducts,
      searchQuery: "",
      selectedCategory: "",
      cartItems: [],

      // Actions
      setUser: (user) => set({ currentUser: user, isAuthenticated: !!user }),

      login: async (email, password) => {
        // Mock authentication
        const user = mockUsers.find((u) => u.email === email)
        if (user && password === "password") {
          set({ currentUser: user, isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => set({ currentUser: null, isAuthenticated: false }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),

      addToCart: (productId, quantity) => {
        const { cartItems } = get()
        const existingItem = cartItems.find((item) => item.productId === productId)

        if (existingItem) {
          set({
            cartItems: cartItems.map((item) =>
              item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
            ),
          })
        } else {
          set({
            cartItems: [...cartItems, { productId, quantity, addedAt: new Date() }],
          })
        }
      },

      removeFromCart: (productId) => {
        set({
          cartItems: get().cartItems.filter((item) => item.productId !== productId),
        })
      },

      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
          return
        }

        set({
          cartItems: get().cartItems.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
        })
      },

      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: "greencart-storage",
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        cartItems: state.cartItems,
      }),
    },
  ),
)
