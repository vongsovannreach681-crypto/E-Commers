import Link from "next/link"
import { Package, Facebook, Mail, Phone, MapPin, Shield, Truck, RefreshCw } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Package className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Reach E-commerce</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              ហាងលក់អនឡាញដ៏គួរឱ្យទុកចិត្តបំផុតនៅកម្ពុជា។ យើងផ្តល់ជូននូវផលិតផលដែលមានគុណភាពខ្ពស់។
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">តំណភ្ជាប់រហ័ស</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  ផលិតផល
                </Link>
              </li>
              <li>
                <Link href="/creator" className="text-muted-foreground hover:text-primary transition-colors">
                  អំពីអ្នកបង្កើត
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-muted-foreground hover:text-primary transition-colors">
                  កន្ត្រកទំនិញ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">ទំនាក់ទំនង</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +855 12 345 678
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                support@reach.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                ភ្នំពេញ, កម្ពុជា
              </li>
              <li className="flex items-center gap-2">
                <Facebook className="h-4 w-4" />
                @ReachEcommerce
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">សេវាកម្មរបស់យើង</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Shield className="h-4 w-4 text-accent" />
                ការទូទាត់សុវត្ថិភាព
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Truck className="h-4 w-4 text-accent" />
                ដឹកជញ្ជូនលឿន
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <RefreshCw className="h-4 w-4 text-accent" />
                ប្រគល់មកវិញក្នុង ៧ ថ្ងៃ
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Reach E-commerce។ រក្សាសិទ្ធិគ្រប់យ៉ាង។</p>
          <p className="mt-2">បង្កើតដោយ Vorng Sovannreach</p>
        </div>
      </div>
    </footer>
  )
}
