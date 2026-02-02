"use client"

import { Button } from "@/components/ui/button"
import { ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <ShoppingBag className="h-4 w-4" />
            <span>សូមស្វាគមន៍មកកាន់ Reach E-commerce</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            ទិញទំនិញអនឡាញ
            <span className="text-primary"> ងាយស្រួល និង លឿន</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl text-pretty">
            រកមើលផលិតផលដ៏ល្អបំផុត រួមទាំងអាហារឆ្ងាញ់ ប្រដាប់លេងកុមារ និងភេសជ្ជៈស្រស់ៗ ជាមួយនឹងការដឹកជញ្ជូនលឿន និងតម្លៃសមរម្យ។
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="gap-2">
              <Link href="/products">
                <ShoppingBag className="h-5 w-5" />
                ទិញឥឡូវនេះ
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
              <Link href="/creator">
                ស្គាល់អ្នកបង្កើត
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
