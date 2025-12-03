import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
// Pages
import Index from "./pages/Index";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAddItem from "./pages/admin/AdminAddItem";
import AdminManageItems from "./pages/admin/AdminManageItems";
import AdminOrders from "./pages/admin/AdminOrders";
import NotFound from "./pages/NotFound";
import TrackOrder from "@/pages/student/Trackorder";

const queryClient = new QueryClient();

/**
 * Main App component with routing configuration.
 * Wraps the app with necessary providers:
 * - QueryClientProvider for React Query
 * - AuthProvider for admin authentication
 * - CartProvider for shopping cart state
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/cart" element={<CartPage />} />
              
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/add-item" element={<AdminAddItem />} />
              <Route path="/admin/manage-items" element={<AdminManageItems />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/student/track-order" element={<TrackOrder />} />
              
              {/* Catch-all 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
