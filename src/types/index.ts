export type Role = 'CUSTOMER' | 'ADMIN'

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'

export type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  phone?: string
  avatar?: string
  createdAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
}

export interface ProductVariant {
  id: string
  productId: string
  size: string
  color?: string
  stock: number
  sku: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  salePrice?: number
  images: string[]
  categoryId: string
  category?: Category
  variants?: ProductVariant[]
  isFeatured: boolean
  isPublished: boolean
  createdAt: Date
}

export interface CartItem {
  id: string
  cartId: string
  productId: string
  variantId: string
  quantity: number
  product: Product
  variant: ProductVariant
}

export interface Cart {
  id: string
  userId: string
  items: CartItem[]
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  variantId: string
  quantity: number
  price: number
  product: Product
  variant: ProductVariant
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: string
  total: number
  createdAt: Date
  items: OrderItem[]
}

// API Response types
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

// Cart Store types
export interface CartStoreItem {
  productId: string
  variantId: string
  name: string
  price: number
  image: string
  size: string
  color?: string
  quantity: number
}
