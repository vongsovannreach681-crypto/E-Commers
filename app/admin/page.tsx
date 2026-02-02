"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useStore, type Product, type Order } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  Upload,
} from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

const statusLabels: Record<Order["status"], string> = {
  pending: "កំពុងរង់ចាំ",
  confirmed: "បានបញ្ជាក់",
  shipped: "កំពុងដឹកជញ្ជូន",
  delivered: "បានដឹកជញ្ជូន",
}

const statusColors: Record<Order["status"], string> = {
  pending: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  confirmed: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  shipped: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-600 border-green-500/20",
}

const categoryLabels: Record<string, string> = {
  food: "អាហារ",
  drink: "ភេសជ្ជៈ",
}

export default function AdminPage() {
  const { state, dispatch } = useStore()
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productForm, setProductForm] = useState({
    name: "",
    nameKh: "",
    description: "",
    descriptionKh: "",
    price: "",
    category: "food" as "food" | "drink",
    image: "",
    stock: "",
  })

  const totalRevenue = state.orders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = state.orders.length
  const totalProducts = state.products.length
  const pendingOrders = state.orders.filter((o) => o.status === "pending").length

  const resetForm = () => {
    setProductForm({
      name: "",
      nameKh: "",
      description: "",
      descriptionKh: "",
      price: "",
      category: "food",
      image: "",
      stock: "",
    })
    setEditingProduct(null)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setProductForm({
      name: product.name,
      nameKh: product.nameKh,
      description: product.description,
      descriptionKh: product.descriptionKh,
      price: product.price.toString(),
      category: product.category,
      image: product.image,
      stock: product.stock.toString(),
    })
    setIsProductDialogOpen(true)
  }

  const handleSubmitProduct = () => {
    if (!productForm.name || !productForm.nameKh || !productForm.price) {
      toast.error("សូមបំពេញព័ត៌មានចាំបាច់")
      return
    }

    const productData: Product = {
      id: editingProduct?.id || `prod-${Date.now()}`,
      name: productForm.name,
      nameKh: productForm.nameKh,
      description: productForm.description,
      descriptionKh: productForm.descriptionKh,
      price: parseFloat(productForm.price),
      category: productForm.category,
      image: productForm.image || "/placeholder.svg",
      stock: parseInt(productForm.stock) || 0,
      rating: editingProduct?.rating || 4.5,
      reviews: editingProduct?.reviews || 0,
    }

    if (editingProduct) {
      dispatch({ type: "UPDATE_PRODUCT", product: productData })
      toast.success("បានកែប្រែផលិតផល")
    } else {
      dispatch({ type: "ADD_PRODUCT", product: productData })
      toast.success("បានបន្ថែមផលិតផល")
    }

    setIsProductDialogOpen(false)
    resetForm()
  }

  const handleDeleteProduct = (productId: string) => {
    dispatch({ type: "DELETE_PRODUCT", productId })
    toast.success("បានលុបផលិតផល")
  }

  const handleUpdateOrderStatus = (orderId: string, status: Order["status"]) => {
    dispatch({ type: "UPDATE_ORDER_STATUS", orderId, status })
    toast.success("បានកែប្រែស្ថានភាព")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">ផ្ទាំងគ្រប់គ្រង</h1>
          <p className="text-muted-foreground">
            គ្រប់គ្រងផលិតផល និង ការបញ្ជាទិញរបស់អ្នក
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ប្រាក់ចំណូល</p>
                  <p className="text-2xl font-bold">${totalRevenue.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-blue-500/10">
                  <ShoppingCart className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ការបញ្ជាទិញ</p>
                  <p className="text-2xl font-bold">{totalOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-green-500/10">
                  <Package className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ផលិតផល</p>
                  <p className="text-2xl font-bold">{totalProducts}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-yellow-500/10">
                  <TrendingUp className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">កំពុងរង់ចាំ</p>
                  <p className="text-2xl font-bold">{pendingOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
            <TabsTrigger value="products">ផលិតផល</TabsTrigger>
            <TabsTrigger value="orders">ការបញ្ជាទិញ</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">គ្រប់គ្រងផលិតផល</h2>
              <Dialog open={isProductDialogOpen} onOpenChange={(open) => {
                setIsProductDialogOpen(open)
                if (!open) resetForm()
              }}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    បន្ថែមផលិតផល
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingProduct ? "កែប្រែផលិតផល" : "បន្ថែមផលិតផលថ្មី"}
                    </DialogTitle>
                    <DialogDescription>
                      បំពេញព័ត៌មានផលិតផលខាងក្រោម
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">ឈ្មោះ (English)</Label>
                        <Input
                          id="name"
                          value={productForm.name}
                          onChange={(e) =>
                            setProductForm({ ...productForm, name: e.target.value })
                          }
                          placeholder="Product name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="nameKh">ឈ្មោះ (ខ្មែរ)</Label>
                        <Input
                          id="nameKh"
                          value={productForm.nameKh}
                          onChange={(e) =>
                            setProductForm({ ...productForm, nameKh: e.target.value })
                          }
                          placeholder="ឈ្មោះផលិតផល"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">ការពិពណ៌នា (English)</Label>
                      <Textarea
                        id="description"
                        value={productForm.description}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            description: e.target.value,
                          })
                        }
                        placeholder="Product description"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="descriptionKh">ការពិពណ៌នា (ខ្មែរ)</Label>
                      <Textarea
                        id="descriptionKh"
                        value={productForm.descriptionKh}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            descriptionKh: e.target.value,
                          })
                        }
                        placeholder="ការពិពណ៌នាផលិតផល"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="price">តម្លៃ ($)</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={productForm.price}
                          onChange={(e) =>
                            setProductForm({ ...productForm, price: e.target.value })
                          }
                          placeholder="0.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="stock">ស្តុក</Label>
                        <Input
                          id="stock"
                          type="number"
                          value={productForm.stock}
                          onChange={(e) =>
                            setProductForm({ ...productForm, stock: e.target.value })
                          }
                          placeholder="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">ប្រភេទ</Label>
                        <Select
                          value={productForm.category}
                          onValueChange={(value: "food" | "drink") =>
                            setProductForm({ ...productForm, category: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="food">អាហារ</SelectItem>
                            <SelectItem value="drink">ភេសជ្ជៈ</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image">URL រូបភាព</Label>
                      <div className="flex gap-2">
                        <Input
                          id="image"
                          value={productForm.image}
                          onChange={(e) =>
                            setProductForm({ ...productForm, image: e.target.value })
                          }
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>
                      {productForm.image && (
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted mt-2">
                          <Image
                            src={productForm.image || "/placeholder.svg"}
                            alt="Preview"
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsProductDialogOpen(false)}>
                      បោះបង់
                    </Button>
                    <Button onClick={handleSubmitProduct}>
                      {editingProduct ? "រក្សាទុក" : "បន្ថែម"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>រូបភាព</TableHead>
                      <TableHead>ឈ្មោះ</TableHead>
                      <TableHead>ប្រភេទ</TableHead>
                      <TableHead>តម្លៃ</TableHead>
                      <TableHead>ស្តុក</TableHead>
                      <TableHead className="text-right">សកម្មភាព</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.nameKh}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{product.nameKh}</p>
                            <p className="text-sm text-muted-foreground">
                              {product.name}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {categoryLabels[product.category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          ${product.price.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={product.stock < 10 ? "destructive" : "outline"}
                          >
                            {product.stock}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditProduct(product)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <h2 className="text-xl font-bold">គ្រប់គ្រងការបញ្ជាទិញ</h2>

            {state.orders.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">មិនមានការបញ្ជាទិញទេ</p>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>លេខបញ្ជាទិញ</TableHead>
                        <TableHead>អតិថិជន</TableHead>
                        <TableHead>ផលិតផល</TableHead>
                        <TableHead>សរុប</TableHead>
                        <TableHead>ស្ថានភាព</TableHead>
                        <TableHead className="text-right">សកម្មភាព</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {state.orders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono text-sm">
                            {order.id}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{order.customerName}</p>
                              <p className="text-sm text-muted-foreground">
                                {order.customerPhone}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {order.items.map((item) => (
                                <p key={item.product.id} className="text-sm">
                                  {item.product.nameKh} x{item.quantity}
                                </p>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="font-bold text-primary">
                            ${order.total.toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={statusColors[order.status]}
                              variant="outline"
                            >
                              {statusLabels[order.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Select
                              value={order.status}
                              onValueChange={(value: Order["status"]) =>
                                handleUpdateOrderStatus(order.id, value)
                              }
                            >
                              <SelectTrigger className="w-[140px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">កំពុងរង់ចាំ</SelectItem>
                                <SelectItem value="confirmed">បានបញ្ជាក់</SelectItem>
                                <SelectItem value="shipped">កំពុងដឹកជញ្ជូន</SelectItem>
                                <SelectItem value="delivered">បានដឹកជញ្ជូន</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
