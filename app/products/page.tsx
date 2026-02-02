"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Filter, UtensilsCrossed, Coffee, LayoutGrid } from "lucide-react"

const categories = [
  { id: "all", label: "ទាំងអស់", icon: LayoutGrid },
  { id: "food", label: "អាហារ", icon: UtensilsCrossed },
  { id: "drink", label: "ភេសជ្ជៈ", icon: Coffee },
]

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  
  const { state } = useStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState("popular")

  const filteredProducts = useMemo(() => {
    let products = [...state.products]

    // Filter by search
    if (searchQuery) {
      products = products.filter(
        (p) =>
          p.nameKh.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.descriptionKh.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== "all") {
      products = products.filter((p) => p.category === selectedCategory)
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        products.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        products.sort((a, b) => b.price - a.price)
        break
      case "rating":
        products.sort((a, b) => b.rating - a.rating)
        break
      case "popular":
      default:
        products.sort((a, b) => b.reviews - a.reviews)
    }

    return products
  }, [state.products, searchQuery, selectedCategory, sortBy])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">ផលិតផលទាំងអស់</h1>
          <p className="text-muted-foreground">
            រកមើលផលិតផលដ៏ល្អបំផុតសម្រាប់អ្នក
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ស្វែងរកផលិតផល..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="gap-2"
              >
                <category.icon className="h-4 w-4" />
                {category.label}
              </Button>
            ))}
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-[200px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="តម្រៀប" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">ពេញនិយមបំផុត</SelectItem>
              <SelectItem value="rating">ពិន្ទុខ្ពស់បំផុត</SelectItem>
              <SelectItem value="price-low">តម្លៃ: ទាប - ខ្ពស់</SelectItem>
              <SelectItem value="price-high">តម្លៃ: ខ្ពស់ - ទាប</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <p className="text-muted-foreground mb-6">
          រកឃើញ {filteredProducts.length} ផលិតផល
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              មិនមានផលិតផលដែលត្រូវគ្នាទេ
            </p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
