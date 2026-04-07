export interface Client {
    id: number
    name: string
    email: string
    phone: string
    city: string
}

export interface Product {
    id: number
    name: string
    price: number
    stock: number
    category: string
}

export type OrderStatus = 'en cours' | 'livrée'

export interface OrderItem {
    productId: number
    quantity: number
}

export interface Order {
    id: number
    clientId: number
    products: OrderItem[]
    status: OrderStatus
}