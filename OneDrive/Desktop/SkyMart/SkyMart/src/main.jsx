import { createRoot } from 'react-dom/client'
import './index.css'
import AuthProvider from './context/AppContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import CartProvider from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(

   <AuthProvider>
    <CartProvider>
    <AppRoutes />
    <ToastContainer position="top-right" autoClose={2500} />
    </CartProvider>
  </AuthProvider>

)
