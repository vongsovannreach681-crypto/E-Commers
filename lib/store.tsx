"use client"

import React, { createContext, useContext, useReducer, useEffect } from "react"

export interface Product {
  id: string
  name: string
  nameKh: string
  description: string
  descriptionKh: string
  price: number
  category: "food" | "drink"
  image: string
  stock: number
  rating: number
  reviews: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: "pending" | "confirmed" | "shipped" | "delivered"
  createdAt: string
  customerName: string
  customerPhone: string
  customerAddress: string
}

interface StoreState {
  products: Product[]
  cart: CartItem[]
  orders: Order[]
  isAdmin: boolean
}

type StoreAction =
  | { type: "ADD_TO_CART"; product: Product }
  | { type: "REMOVE_FROM_CART"; productId: string }
  | { type: "UPDATE_CART_QUANTITY"; productId: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "ADD_PRODUCT"; product: Product }
  | { type: "UPDATE_PRODUCT"; product: Product }
  | { type: "DELETE_PRODUCT"; productId: string }
  | { type: "ADD_ORDER"; order: Order }
  | { type: "UPDATE_ORDER_STATUS"; orderId: string; status: Order["status"] }
  | { type: "SET_ADMIN"; isAdmin: boolean }
  | { type: "LOAD_STATE"; state: Partial<StoreState> }

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Fried Rice",
    nameKh: "បាយឆា",
    description: "Delicious Cambodian fried rice with vegetables",
    descriptionKh: "បាយឆាខ្មែរឆ្ងាញ់ជាមួយបន្លែ",
    price: 2.99,
    category: "food",
    image: "/images/products/fried-rice.jpg",
    stock: 50,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Lok Lak",
    nameKh: "ឡុកឡាក់",
    description: "Traditional Cambodian beef stir-fry",
    descriptionKh: "សាច់គោឆារបស់ខ្មែរបុរាណ",
    price: 2.99,
    category: "food",
    image: "/images/products/lok-lak.jpg",
    stock: 30,
    rating: 4.9,
    reviews: 89,
  },
  {
    id: "5",
    name: "Coconut Water",
    nameKh: "ទឹកដូង",
    description: "Fresh natural coconut water",
    descriptionKh: "ទឹកដូងធម្មជាតិស្រស់",
    price: 0.99,
    category: "drink",
    image: "/images/products/coconut-water.jpg",
    stock: 100,
    rating: 4.6,
    reviews: 203,
  },
  {
    id: "6",
    name: "Sugarcane Juice",
    nameKh: "ទឹកអំពៅ",
    description: "Fresh pressed sugarcane juice",
    descriptionKh: "ទឹកអំពៅច្របាច់ស្រស់",
    price: 0.99,
    category: "drink",
    image: "/images/products/sugarcane-juice.jpg",
    stock: 80,
    rating: 4.4,
    reviews: 167,
  },
]

const initialState: StoreState = {
  products: initialProducts,
  cart: [],
  orders: [],
  isAdmin: false,
}

function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.find(
        (item) => item.product.id === action.product.id
      )
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.product.id === action.product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.product, quantity: 1 }],
      }
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.product.id !== action.productId),
      }
    case "UPDATE_CART_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.productId
            ? { ...item, quantity: action.quantity }
            : item
        ),
      }
    case "CLEAR_CART":
      return { ...state, cart: [] }
    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.product] }
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.product.id ? action.product : p
        ),
      }
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.productId),
      }
    case "ADD_ORDER":
      return { ...state, orders: [...state.orders, action.order] }
    case "UPDATE_ORDER_STATUS":
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.orderId ? { ...o, status: action.status } : o
        ),
      }
    case "SET_ADMIN":
      return { ...state, isAdmin: action.isAdmin }
    case "LOAD_STATE":
      return { ...state, ...action.state }
    default:
      return state
  }
}

const defaultContextValue = {
  state: initialState,
  dispatch: (() => {}) as React.Dispatch<StoreAction>,
}

const StoreContext = createContext<{
  state: StoreState
  dispatch: React.Dispatch<StoreAction>
}>(defaultContextValue)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)
  const [mounted, setMounted] = React.useState(false)

  useEffect(() => {
    setMounted(true)
    const savedCart = localStorage.getItem("reach-cart")
    const savedOrders = localStorage.getItem("reach-orders")
    const savedProducts = localStorage.getItem("reach-products")
    
    if (savedCart || savedOrders || savedProducts) {
      dispatch({
        type: "LOAD_STATE",
        state: {
          cart: savedCart ? JSON.parse(savedCart) : [],
          orders: savedOrders ? JSON.parse(savedOrders) : [],
          products: savedProducts ? JSON.parse(savedProducts) : initialProducts,
        },
      })
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("reach-cart", JSON.stringify(state.cart))
      localStorage.setItem("reach-orders", JSON.stringify(state.orders))
      localStorage.setItem("reach-products", JSON.stringify(state.products))
    }
  }, [state.cart, state.orders, state.products, mounted])

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}
