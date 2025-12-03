import { Plus, Check } from 'lucide-react';
import { MenuItem } from '@/types/canteen';
import { useCart } from '@/contexts/CartContext';
import { getImageUrl } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface FoodCardProps {
  item: MenuItem;
  index?: number;
}

/**
 * Food item card component for the menu grid.
 * Shows food image, name, description, price, and add to cart button.
 */
export function FoodCard({ item, index = 0 }: FoodCardProps) {
  const { addToCart, getItemQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  const handleAddToCart = () => {
    addToCart(item);
  };

  return (
    <div
      className={cn(
        'food-card group animate-fade-in-up opacity-0',
        `delay-${(index % 5) * 100}`
      )}
      style={{ animationDelay: `${(index % 8) * 50}ms`, animationFillMode: 'forwards' }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={getImageUrl(item.image)}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Category Badge */}
        <Badge variant="category" className="absolute top-3 left-3">
          {item.category}
        </Badge>

        {/* Quantity indicator if in cart */}
        {quantity > 0 && (
          <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm shadow-lg">
            {quantity}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
            {item.name}
          </h3>
          <span className="shrink-0 font-display text-lg font-bold text-primary">
            ₹{item.price}
          </span>
        </div>

        {item.description && (
          <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
            {item.description}
          </p>
        )}

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          className="w-full"
          variant={quantity > 0 ? 'secondary' : 'default'}
        >
          {quantity > 0 ? (
            <>
              <Check className="h-4 w-4" />
              Add More
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add to Cart
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
