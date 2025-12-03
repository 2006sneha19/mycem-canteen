import { Clock, User, Package } from 'lucide-react';
import { Order, OrderStatus } from '@/types/canteen';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface OrderCardProps {
  order: Order;
  onStatusChange: (orderId: number, status: OrderStatus) => void;
  isLoading?: boolean;
}

/**
 * Order card component for admin order management.
 * Shows order details and status change buttons.
 */
export function OrderCard({ order, onStatusChange, isLoading }: OrderCardProps) {
  // Calculate grand total from all order items
  const grandTotal = order.items.reduce((total, orderItem) => {
    const itemPrice = orderItem.menu_item?.price || 0;
    return total + itemPrice * orderItem.quantity;
  }, 0);

  const getStatusVariant = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return 'pending';
      case 'Completed':
        return 'completed';
      case 'Collected':
        return 'collected';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border bg-secondary/30 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="font-display text-lg font-bold">#{order.id}</p>
            </div>
          </div>
          
          <Badge variant={getStatusVariant(order.status)} className="text-sm px-3 py-1">
            {order.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Customer Info */}
        <div className="mb-4 flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{order.student_name}</span>
          </div>
          {order.pickup_time && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Pickup: {order.pickup_time}</span>
            </div>
          )}
        </div>

        {/* Order Items */}
        <div className="mb-4 space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Items:</p>
          <div className="rounded-lg bg-secondary/50 p-3">
            {order.items.map((orderItem) => (
              <div
                key={orderItem.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">
                    {orderItem.menu_item?.name || `Item #${orderItem.item_id}`}
                  </span>
                  <span className="text-muted-foreground">× {orderItem.quantity}</span>
                </div>
                <span className="font-medium">
                  ₹{(orderItem.menu_item?.price || 0) * orderItem.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grand Total */}
        <div className="mb-6 flex items-center justify-between rounded-lg bg-primary/10 p-4">
          <span className="font-display font-semibold">Grand Total</span>
          <span className="font-display text-2xl font-bold text-primary">
            ₹{grandTotal}
          </span>
        </div>

        {/* Status Actions */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={order.status === 'Pending' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onStatusChange(order.id, 'Pending')}
            disabled={isLoading || order.status === 'Pending'}
          >
            Mark Pending
          </Button>
          <Button
            variant={order.status === 'Completed' ? 'success' : 'outline'}
            size="sm"
            onClick={() => onStatusChange(order.id, 'Completed')}
            disabled={isLoading || order.status === 'Completed'}
          >
            Mark Completed
          </Button>
          <Button
            variant={order.status === 'Collected' ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => onStatusChange(order.id, 'Collected')}
            disabled={isLoading || order.status === 'Collected'}
          >
            Mark Collected
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
