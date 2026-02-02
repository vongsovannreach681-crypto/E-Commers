"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useStore, type Order } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Banknote,
  Shield,
  CheckCircle,
  Send,
} from "lucide-react"
import { toast } from "sonner"

const paymentMethods = [
  { id: "aba", name: "ABA Pay", icon: CreditCard },
  { id: "wing", name: "Wing", icon: Smartphone },
  { id: "cash", name: "សាច់ប្រាក់នៅពេលដឹកជញ្ជូន", icon: Banknote },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { state, dispatch } = useStore()
  const { cart } = state

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "aba",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderId, setOrderId] = useState("")

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const shipping = subtotal > 50 ? 0 : 1.99
  const total = subtotal + shipping

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const sendTelegramNotification = async (order: Order) => {
    try {
      const botToken = "8536706460:AAFPaSwcqm4GkmYN3z07Uuo8W5rwbAnJslE"
      const chatId = "@ReachToTBot"
      
      const itemsList = order.items
        .map(
          (item) =>
            `- ${item.product.nameKh} x${item.quantity} = $${(
              item.product.price * item.quantity
            ).toFixed(2)}`
        )
        .join("\n")

      const message = `
🛒 *ការបញ្ជាទិញថ្មី!*
━━━━━━━━━━━━━━━
📦 លេខបញ្ជាទិញ: \`${order.id}\`
👤 ឈ្មោះ: ${order.customerName}
📞 ទូរស័ព្ទ: ${order.customerPhone}
📍 អាសយដ្ឋាន: ${order.customerAddress}
━━━━━━━━━━━━━━━
📋 *ផលិតផល:*
${itemsList}
━━━━━━━━━━━━━━━
💰 *សរុប: $${order.total.toFixed(2)}*
📅 កាលបរិច្ឆេទ: ${new Date(order.createdAt).toLocaleString("km-KH")}
      `.trim()

      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      })
    } catch (error) {
      console.error("Failed to send Telegram notification:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("សូមបំពេញព័ត៌មានទាំងអស់")
      return
    }

    setIsSubmitting(true)

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      items: cart,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
      customerName: formData.name,
      customerPhone: formData.phone,
      customerAddress: formData.address,
    }

    // Add order and send notification
    dispatch({ type: "ADD_ORDER", order: newOrder })
    await sendTelegramNotification(newOrder)
    dispatch({ type: "CLEAR_CART" })

    setOrderId(newOrder.id)
    setOrderComplete(true)
    setIsSubmitting(false)
    toast.success("ការបញ្ជាទិញបានជោគជ័យ!")
  }

  if (cart.length === 0 && !orderComplete) {
    router.push("/cart")
    return null
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold mb-4">ការបញ្ជាទិញបានជោគជ័យ!</h1>
            <p className="text-muted-foreground mb-2">
              អរគុណសម្រាប់ការបញ្ជាទិញរបស់អ្នក។
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              លេខបញ្ជាទិញ: <span className="font-mono font-bold">{orderId}</span>
            </p>
            <div className="space-y-4">
              <Button asChild className="w-full">
                <Link href="/products">បន្តទិញទំនិញ</Link>
              </Button>
              <Button asChild variant="outline" className="w-full gap-2 bg-transparent">
                <a
                  href="https://t.me/ReachToTBot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send className="h-4 w-4" />
                  ទាក់ទងតាម Telegram
                </a>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            ត្រឡប់ទៅកន្ត្រក
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">បង់ប្រាក់</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Info */}
              <Card>
                <CardHeader>
                  <CardTitle>ព័ត៌មានអតិថិជន</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">ឈ្មោះពេញ</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="បញ្ចូលឈ្មោះរបស់អ្នក"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">លេខទូរស័ព្ទ</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="បញ្ចូលលេខទូរស័ព្ទ"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">អាសយដ្ឋានដឹកជញ្ជូន</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="បញ្ចូលអាសយដ្ឋានពេញលេញ"
                      rows={3}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>វិធីបង់ប្រាក់</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={formData.paymentMethod}
                    onValueChange={(value) =>
                      setFormData({ ...formData, paymentMethod: value })
                    }
                    className="space-y-3"
                  >
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                          formData.paymentMethod === method.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() =>
                          setFormData({ ...formData, paymentMethod: method.id })
                        }
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <method.icon className="h-5 w-5 text-primary" />
                        <Label htmlFor={method.id} className="cursor-pointer flex-1">
                          {method.name}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Security Notice */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>ព័ត៌មានរបស់អ្នកត្រូវបានការពារដោយសុវត្ថិភាព</span>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>សង្ខេបការបញ្ជាទិញ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.nameKh}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm line-clamp-1">
                          {item.product.nameKh}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ចំនួន: {item.quantity}
                        </p>
                        <p className="text-sm font-bold text-primary">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">សរុបរង</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">ការដឹកជញ្ជូន</span>
                      <span>
                        {shipping === 0 ? (
                          <span className="text-green-600">ឥតគិតថ្លៃ</span>
                        ) : (
                          `$${shipping.toFixed(2)}`
                        )}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-bold text-lg">
                    <span>សរុប</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "កំពុងដំណើរការ..." : "បញ្ជាក់ការបញ្ជាទិញ"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
