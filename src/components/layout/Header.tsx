import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, UtensilsCrossed, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

/**
 * Main navigation header component.
 * Shows different navigation based on admin status.
 */
export function Header() {
  const { getItemCount } = useCart();
  const { isAdmin, logout } = useAuth();
  const location = useLocation();
  const itemCount = getItemCount();

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:scale-110">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            Smart<span className="text-primary">Canteen</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          {!isAdminRoute && (
            <>
              <Link to="/menu">
                <Button
                  variant={location.pathname === '/menu' ? 'secondary' : 'ghost'}
                  className="hidden sm:inline-flex"
                >
                  Menu
                </Button>
              </Link>

              {/* Track Order Button */}
              {localStorage.getItem("lastOrderId") && (
                <Link to="/student/track-order">
                  <Button
                    variant={location.pathname === '/student/track-order' ? 'secondary' : 'ghost'}
                    className="hidden sm:inline-flex"
                  >
                    Track Order
                  </Button>
                </Link>
              )}

              {/* Cart Button with Badge */}
              <Link to="/cart" className="relative">
                <Button
                  variant={location.pathname === '/cart' ? 'secondary' : 'ghost'}
                  size="icon"
                >
                  <ShoppingCart className="h-5 w-5" />
                </Button>
                {itemCount > 0 && (
                  <span className="cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>
                )}
              </Link>
            </>
          )}

          {/* Admin Navigation */}
          {isAdmin ? (
            <>
              {isAdminRoute ? (
                <Link to="/menu">
                  <Button variant="ghost">View Menu</Button>
                </Link>
              ) : (
                <Link to="/admin/dashboard">
                  <Button variant="ghost">
                    <User className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
              )}
              <Button variant="ghost" size="icon" onClick={logout} title="Logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <Link to="/admin/login">
              <Button variant="ghost" className="text-muted-foreground">
                <User className="h-4 w-4 mr-2" />
                Admin
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
