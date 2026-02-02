"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, CheckCircle } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            ជាវព័ត៌មានថ្មីៗ
          </h2>
          <p className="mb-8 opacity-90">
            ទទួលបានការផ្សព្វផ្សាយពិសេស និង ព័ត៌មានថ្មីៗអំពីផលិតផល
          </p>
          
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 text-lg">
              <CheckCircle className="h-6 w-6" />
              <span>អរគុណ! អ្នកបានជាវរួចហើយ។</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="បញ្ចូលអ៊ីមែលរបស់អ្នក"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                required
              />
              <Button type="submit" variant="secondary" className="gap-2 whitespace-nowrap">
                <Send className="h-4 w-4" />
                ជាវឥឡូវ
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
