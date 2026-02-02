"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingCart, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useStore, type Product } from "@/lib/store"
import { toast } from "sonner"

interface ProductCardProps {
  product: Product
}

const categoryLabels: Record<string, string> = {
  food: "អាហារ",
  toy: "ប្រដាប់លេង",
  drink: "ភេសជ្ជៈ",
}

export function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useStore()

  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", product })
    toast.success(`បានបន្ថែម ${product.nameKh} ទៅកន្ត្រក`)
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.nameKh}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Badge className="absolute top-2 left-2" variant="secondary">
            {categoryLabels[product.category]}
          </Badge>
          {product.stock < 10 && (
            <Badge className="absolute top-2 right-2" variant="destructive">
              នៅសល់តិច
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-lg mb-1 line-clamp-1 hover:text-primary transition-colors">
            {product.nameKh}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {product.descriptionKh}
          </p>
        </Link>
        <div className="flex items-center gap-1 mb-2">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-muted-foreground">
            ({product.reviews} ការវាយតម្លៃ)
          </span>
        </div>
        <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} className="w-full gap-2">
          <ShoppingCart className="h-4 w-4" />
          បន្ថែមទៅកន្ត្រក
        </Button>
      </CardFooter>
    </Card>
  )
}
