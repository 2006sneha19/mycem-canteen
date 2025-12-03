import { useState, useEffect } from 'react';
import { Loader2, RefreshCw, Package } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { OrderCard } from '@/components/orders/OrderCard';
import { Button } from '@/components/ui/button';
import { getOrders, updateOrderStatus } from '@/services/api';
import { Order, OrderStatus } from '@/types/canteen';
import { toast } from '@/hooks/use-toast';

// Sample orders for demo
const SAMPLE_ORDERS: Order[] = [
  {
    id: 1,
    student_name: 'Rahul Sharma',
    pickup_time: '11:30 AM',
    status: 'Pending',
    items: [
      { id: 1, order_id: 1, item_id: 1, quantity: 2, menu_item: { id: 1, name: 'Masala Dosa', category: 'South Indian', price: 60, available: true, description: null, image: null } },
      { id: 2, order_id: 1, item_id: 6, quantity: 1, menu_item: { id: 6, name: 'Masala Chai', category: 'Beverages', price: 15, available: true, description: null, image: null } },
    ],
  },
  {
    id: 2,
    student_name: 'Priya Patel',
    pickup_time: null,
    status: 'Completed',
    items: [
      { id: 3, order_id: 2, item_id: 3, quantity: 1, menu_item: { id: 3, name: 'Veg Biryani', category: 'Rice', price: 90, available: true, description: null, image: null } },
    ],
  },
  {
    id: 3,
    student_name: 'Amit Kumar',
    pickup_time: '12:00 PM',
    status: 'Collected',
    items: [
      { id: 4, order_id: 3, item_id: 5, quantity: 3, menu_item: { id: 5, name: 'Samosa', category: 'Snacks', price: 20, available: true, description: null, image: null } },
      { id: 5, order_id: 3, item_id: 7, quantity: 2, menu_item: { id: 7, name: 'Cold Coffee', category: 'Beverages', price: 50, available: true, description: null, image: null } },
    ],
  },
];

/**
 * Admin page for viewing and managing orders.
 * Shows all orders with status update buttons.
 */
const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);

  // Fetch orders
  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const data = await getOrders();
      // Sort by ID descending (newest first)
      const sorted = data.sort((a, b) => b.id - a.id);
      setOrders(sorted.length > 0 ? sorted : SAMPLE_ORDERS);
    } catch (error) {
      console.log('Using sample orders');
      setOrders(SAMPLE_ORDERS);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Handle status change
  const handleStatusChange = async (orderId: number, status: OrderStatus) => {
    setUpdatingOrderId(orderId);
    
    try {
      await updateOrderStatus(orderId, status);
    } catch (error) {
      // Continue anyway for demo
    }
    
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
    
    toast({
      title: 'Status updated',
      description: `Order #${orderId} marked as ${status}`,
    });
    
    setUpdatingOrderId(null);
  };

  // Count orders by status
  const pendingCount = orders.filter((o) => o.status === 'Pending').length;
  const completedCount = orders.filter((o) => o.status === 'Completed').length;
  const collectedCount = orders.filter((o) => o.status === 'Collected').length;

  return (
    <AdminLayout>
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            View Orders
          </h1>
          <p className="text-muted-foreground">
            Manage customer orders and update their status
          </p>
        </div>
        <Button variant="outline" onClick={fetchOrders} disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-800">Pending</p>
          <p className="font-display text-2xl font-bold text-yellow-900">{pendingCount}</p>
        </div>
        <div className="p-4 rounded-xl bg-green-50 border border-green-200">
          <p className="text-sm text-green-800">Completed</p>
          <p className="font-display text-2xl font-bold text-green-900">{completedCount}</p>
        </div>
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-800">Collected</p>
          <p className="font-display text-2xl font-bold text-blue-900">{collectedCount}</p>
        </div>
      </div>

      {/* Orders List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-secondary mb-4">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-lg text-muted-foreground">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onStatusChange={handleStatusChange}
              isLoading={updatingOrderId === order.id}
            />
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;
