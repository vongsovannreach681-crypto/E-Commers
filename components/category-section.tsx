"use client"

import Link from "next/link"
import { UtensilsCrossed, Coffee, Gamepad2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    id: "food",
    name: "អាហារ",
    description: "អាហារខ្មែរឆ្ងាញ់ៗ និង អាហារអន្តរជាតិ",
    icon: UtensilsCrossed,
    color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    borderColor: "border-orange-500/20 hover:border-orange-500/40",
  },
  {
    id: "drink",
    name: "ភេសជ្ជៈ",
    description: "ភេសជ្ជៈស្រស់ៗ និង ធម្មជាតិ",
    icon: Coffee,
    color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    borderColor: "border-teal-500/20 hover:border-teal-500/40",
  },
]

export function CategorySection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            ប្រភេទផលិតផល
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            រកមើលផលិតផលតាមប្រភេទដែលអ្នកចង់បាន
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              <Card className={`transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-2 ${category.borderColor} cursor-pointer h-full`}>
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className={`p-4 rounded-2xl ${category.color} mb-6`}>
                    <category.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
