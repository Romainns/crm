import type { Client, Product, Order } from '../types/entities'

export const mockClients: Client[] = [
    { id: 1, name: 'Zacharie Chamard', email: 'zacharie.chamard@mail.com', phone: '0600000001', city: 'Orthez' },
    { id: 2, name: 'Tyron Morcel', email: 'tyron.morcel@mail.com', phone: '0600000002', city: 'Mont de Marsan' },
    { id: 3, name: 'Romain Sintas', email: 'romain.sintas@mail.com', phone: '0600000003', city: 'Bahus Soubiran' },
    { id: 4, name: 'Lou Pol', email: 'lou.pol@mail.com', phone: '0600000004', city: 'Mont de Marsan' }
]

export const mockProducts: Product[] = [
    { id: 1, name: 'Iphone 16 Pro', price: 700.00, stock: 10, category: 'Téléphonie' },
    { id: 2, name: 'Iphone 17', price: 750.00, stock: 25, category: 'Téléphonie' },
    { id: 3, name: 'Macbook Air M5', price: 1200.00, stock: 5, category: 'Ordinateur' },
]

export const mockOrders: Order[] = [
    {
        id: 1,
        clientId: 1,
        products: [
        { productId: 1, quantity: 1 },
        { productId: 2, quantity: 2 },
        ],
        status: 'en cours',
    },
    {
        id: 2,
        clientId: 2,
        products: [
        { productId: 3, quantity: 1 },
        ],
        status: 'livrée',
    },
]