import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '@/types/canteen';
import { useCart } from '@/contexts/CartContext';
import { getImageUrl } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface CartItemCardProps {
  item: CartItem;
}

/**
 * Cart item card with quantity controls and remove button.
 */
export function CartItemCard({ item }: CartItemCardProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const lineTotal = item.price * item.quantity;

  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:shadow-soft">
      {/* Image */}
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg">
        <img
          src={getImageUrl(item.image)}
          alt={item.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-foreground">
              {item.name}
            </h3>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleRemove}
              className="shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <Badge variant="secondary" className="mt-1">
            {item.category}
          </Badge>
        </div>

        <div className="mt-2 flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="cart-qty"
              size="icon-sm"
              onClick={handleDecrease}
              className="qty-btn"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-semibold">{item.quantity}</span>
            <Button
              variant="cart-qty"
              size="icon-sm"
              onClick={handleIncrease}
              className="qty-btn"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-sm text-muted-foreground">
              ₹{item.price} × {item.quantity}
            </p>
            <p className="font-display text-lg font-bold text-primary">
              ₹{lineTotal}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
