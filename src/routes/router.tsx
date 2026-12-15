import { lazy, Suspense, type ReactNode } from "react"
import { createBrowserRouter, Navigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import NotFoundPage from "@/pages/not-found/NotFoundPage"
import AppLayout from "@/layouts/AppLayout"

const LoginPage = lazy(() => import("@/pages/login/LoginPage"))
const AnalyticsPage = lazy(() => import("@/pages/analytics/AnalyticsPage"))
const CustomersPage = lazy(() => import("@/pages/customers/CustomersPage"))
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"))
const ProductsPage = lazy(() => import("@/pages/products/ProductsPage"))
const SettingsPage = lazy(() => import("@/pages/settings/SettingsPage"))

function PageLoader() {
    return (
        <div className="min-h-[200px] flex items-center justify-center text-slate-500">
            Loading...
        </div>
    )
}

function LazyPage({ children }: { children: ReactNode }) {
    return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}




interface ProtectedRouteProps{
    children:ReactNode
}


function ProtectedRoute({ children }:ProtectedRouteProps){
    const { user, token, isLoading } = useAuth()


    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
                Loading session...
            </div>
        )
    }
    

    if (!token && !user) {
        return <Navigate to="/login" replace />
    }

    return<>{children}</>
}

const router = createBrowserRouter([
    {
        path: 'login',
        element: <LazyPage><LoginPage /></LazyPage>,
    },
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <AppLayout/>
            </ProtectedRoute>
        ),
        errorElement: <NotFoundPage/>,
        children: [
            {
                index: true,
                element: <LazyPage><DashboardPage /></LazyPage>,
            },
            {
                path: 'analytics',
                element: <LazyPage><AnalyticsPage /></LazyPage>
            },
            {
                path: 'customers',
                element: <LazyPage><CustomersPage /></LazyPage>
            },
            {
                path: 'products',
                element: <LazyPage><ProductsPage /></LazyPage>
            },
            {
                path: 'settings',
                element: <LazyPage><SettingsPage /></LazyPage>
            }
        ]
    }
])


export default router