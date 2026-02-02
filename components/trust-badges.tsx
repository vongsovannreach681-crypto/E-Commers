"use client"

import { Shield, Truck, RefreshCw, Headphones, CreditCard, Award } from "lucide-react"

const badges = [
  {
    icon: Shield,
    title: "សុវត្ថិភាព ១០០%",
    description: "ការទូទាត់មានសុវត្ថិភាព",
  },
  {
    icon: Truck,
    title: "ដឹកជញ្ជូនឥតគិតថ្លៃ",
    description: "សម្រាប់ការបញ្ជាទិញលើស $50",
  },
  {
    icon: RefreshCw,
    title: "ផ្លាស់ប្តូរងាយស្រួល",
    description: "ក្នុងរយៈពេល ៧ ថ្ងៃ",
  },
  {
    icon: Headphones,
    title: "ជំនួយ ២៤/៧",
    description: "តាមរយៈ Telegram Bot",
  },
  {
    icon: CreditCard,
    title: "ទូទាត់ច្រើនវិធី",
    description: "ABA, Wing, eSewa",
  },
  {
    icon: Award,
    title: "គុណភាពធានា",
    description: "ផលិតផលល្អបំផុត",
  },
]

export function TrustBadges() {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            ហេតុអ្វីជ្រើសរើសយើង?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            យើងផ្តល់សេវាកម្មល្អបំផុតសម្រាប់អតិថិជនរបស់យើង
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="p-3 rounded-full bg-primary/10 text-primary mb-4">
                <badge.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-1 text-sm">
                {badge.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
