import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import ClientsPage from '../pages/ClientsPage'
import ProductsPage from '../pages/ProductsPage'
import OrdersPage from '../pages/OrdersPage'
import AdminUsersPage from '../pages/AdminUsersPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProtectedRoute from '../components/ProtectedRoute'

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        element: <ProtectedRoute />,
        children: [
        {
            path: '/',
            element: <MainLayout />,
            children: [
            { index: true, element: <DashboardPage /> },
            { path: 'clients', element: <ClientsPage /> },
            { path: 'products', element: <ProductsPage /> },
            { path: 'orders', element: <OrdersPage /> },
            ],
        },
        ],
    },
    {
        element: <ProtectedRoute allowedRoles={['admin']} />,
        children: [
        {
            path: '/',
            element: <MainLayout />,
            children: [{ path: 'admin/users', element: <AdminUsersPage /> }],
        },
        ],
    },
    {
        path: '*',
        element: <NotFoundPage />,
    },
])

export default router