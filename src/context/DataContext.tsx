import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { mockClients, mockOrders, mockProducts } from '../data/mockData'
import type { Client, Order, Product } from '../types/entities'

interface DataContextType {
    clients: Client[]
    products: Product[]
    orders: Order[]
    addClient: (client: Omit<Client, 'id'>) => void
    updateClient: (id: number, updatedClient: Omit<Client, 'id'>) => void
    deleteClient: (id: number) => void
    addProduct: (product: Omit<Product, 'id'>) => void
    updateProduct: (id: number, updatedProduct: Omit<Product, 'id'>) => void
    deleteProduct: (id: number) => void
    addOrder: (order: Omit<Order, 'id'>) => void
    updateOrder: (id: number, updatedOrder: Omit<Order, 'id'>) => void
    deleteOrder: (id: number) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
    const [clients, setClients] = useState<Client[]>(mockClients)
    const [products, setProducts] = useState<Product[]>(mockProducts)
    const [orders, setOrders] = useState<Order[]>(mockOrders)

    const addClient = (client: Omit<Client, 'id'>) => {
        setClients((prev) => [...prev, { id: Date.now(), ...client }])
    }

    const updateClient = (id: number, updatedClient: Omit<Client, 'id'>) => {
        setClients((prev) =>
        prev.map((client) => (client.id === id ? { id, ...updatedClient } : client))
        )
    }

    const deleteClient = (id: number) => {
        setClients((prev) => prev.filter((client) => client.id !== id))
    }

    const addProduct = (product: Omit<Product, 'id'>) => {
        setProducts((prev) => [...prev, { id: Date.now(), ...product }])
    }

    const updateProduct = (id: number, updatedProduct: Omit<Product, 'id'>) => {
        setProducts((prev) =>
        prev.map((product) => (product.id === id ? { id, ...updatedProduct } : product))
        )
    }

    const deleteProduct = (id: number) => {
        const isUsedInOrders = orders.some((order) =>
            order.products.some((item) => item.productId === id)
        )

        if (isUsedInOrders) {
            alert("Impossible de supprimer ce produit : il est déjà utilisé dans une commande.")
            return
        }

        const confirmed = window.confirm('Voulez-vous vraiment supprimer ce produit ?')

        if (!confirmed) return

        setProducts((prev) => prev.filter((product) => product.id !== id))
    }

    const addOrder = (order: Omit<Order, 'id'>) => {
        setOrders((prev) => [...prev, { id: Date.now(), ...order }])
    }

    const updateOrder = (id: number, updatedOrder: Omit<Order, 'id'>) => {
        setOrders((prev) =>
        prev.map((order) => (order.id === id ? { id, ...updatedOrder } : order))
        )
    }

    const deleteOrder = (id: number) => {
        setOrders((prev) => prev.filter((order) => order.id !== id))
    }

    const value = useMemo(
        () => ({
        clients,
        products,
        orders,
        addClient,
        updateClient,
        deleteClient,
        addProduct,
        updateProduct,
        deleteProduct,
        addOrder,
        updateOrder,
        deleteOrder,
        }),
        [clients, products, orders]
    )

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
    const context = useContext(DataContext)

    if (!context) {
        throw new Error('useData must be used within a DataProvider')
    }

    return context
}