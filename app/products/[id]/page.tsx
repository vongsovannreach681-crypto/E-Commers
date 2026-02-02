"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Star,
  ShoppingCart,
  Minus,
  Plus,
  ArrowLeft,
  Truck,
  Shield,
  RefreshCw,
} from "lucide-react"
import { toast } from "sonner"
import { use } from "react" // Import the use hook

const categoryLabels: Record<string, string> = {
  food: "អាហារ",
  drink: "ភេសជ្ជៈ",
}

function ProductContent({ id }: { id: string }) {
  const { state, dispatch } = useStore()
  const [quantity, setQuantity] = useState(1)

  const product = state.products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: "ADD_TO_CART", product })
    }
    toast.success(`បានបន្ថែម ${quantity} ${product.nameKh} ទៅកន្ត្រក`)
  }

  const relatedProducts = state.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            ត្រឡប់ទៅផលិតផល
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.nameKh}
              fill
              className="object-cover"
              priority
            />
            <Badge className="absolute top-4 left-4" variant="secondary">
              {categoryLabels[product.category]}
            </Badge>
            {product.stock < 10 && (
              <Badge className="absolute top-4 right-4" variant="destructive">
                នៅសល់តិច
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {product.nameKh}
            </h1>
            <p className="text-muted-foreground mb-4">{product.name}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
              <span className="text-muted-foreground">
                ({product.reviews} ការវាយតម្លៃ)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-primary">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">ការពិពណ៌នា</h3>
              <p className="text-muted-foreground">{product.descriptionKh}</p>
            </div>

            {/* Stock */}
            <div className="mb-6">
              <p className="text-sm text-muted-foreground">
                នៅក្នុងស្តុក:{" "}
                <span className="font-medium text-foreground">
                  {product.stock} គ្រឿង
                </span>
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-medium">ចំនួន:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="gap-2 mb-8"
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-5 w-5" />
              បន្ថែមទៅកន្ត្រក
            </Button>

            {/* Trust Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                <Truck className="h-5 w-5 text-primary mb-2" />
                <span className="text-xs">ដឹកជញ្ជូនលឿន</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                <Shield className="h-5 w-5 text-primary mb-2" />
                <span className="text-xs">សុវត្ថិភាព</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                <RefreshCw className="h-5 w-5 text-primary mb-2" />
                <span className="text-xs">ប្តូរវិញបាន</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">ផលិតផលដែលពាក់ព័ន្ធ</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/products/${p.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative aspect-square">
                      <Image
                        src={p.image || "/placeholder.svg"}
                        alt={p.nameKh}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold">{p.nameKh}</h3>
                      <p className="text-primary font-bold">
                        ${p.price.toFixed(2)}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params) // Use the use hook here
  return <ProductContent id={id} />
}
