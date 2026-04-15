import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { CartItemCard } from '@/components/cart/CartItemCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { createOrder } from '@/services/api';
import { toast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCart();

  const [studentName, setStudentName] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [phone, setPhone] = useState(''); // ✅ ADDED
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const total = getTotal();

  const handlePlaceOrder = async () => {
    if (!studentName.trim()) {
      toast({
        title: 'Name required',
        description: 'Please enter your name to place the order',
        variant: 'destructive',
      });
      return;
    }

    // ✅ NEW VALIDATION
    if (!phone.trim()) {
      toast({
        title: 'Phone required',
        description: 'Please enter your phone number',
        variant: 'destructive',
      });
      return;
    }

    if (items.length === 0) {
      toast({
        title: 'Cart is empty',
        description: 'Add some items to your cart first',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        student_name: studentName.trim(),
        pickup_time: pickupTime.trim() || undefined,
        user_phone: "+91" + phone.trim(), // ✅ ADDED
        items: items.map((item) => ({
          item_id: item.id,
          quantity: item.quantity,
        })),
      };

      const order = await createOrder(orderPayload);

      localStorage.setItem('lastOrderId', String(order.id));

      setOrderSuccess(true);
      clearCart();

      toast({
        title: 'Order placed successfully! 🎉',
        description: 'Please collect your food and pay at the counter.',
      });

      setTimeout(() => {
        navigate('/student/track-order');
      }, 3000);
    } catch (error) {
      console.error('Order failed:', error);

      toast({
        title: 'Order failed',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto text-center animate-scale-in">
            <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-canteen-green/10 text-canteen-green mb-6">
              <CheckCircle className="h-12 w-12" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">
              Order Placed Successfully!
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Please collect your food and pay at the counter.
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to menu...
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-secondary mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-4">
              Your cart is empty
            </h1>
            <p className="text-muted-foreground mb-6">
              Browse our menu and add some delicious items!
            </p>
            <Link to="/menu">
              <Button variant="hero">
                <ArrowLeft className="h-4 w-4" />
                Browse Menu
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <Link to="/menu">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Your Cart
            </h1>
            <p className="text-muted-foreground">
              Review your order and checkout
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <CartItemCard key={item.id} item={item} />
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">

                {/* FORM */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentName">Your Name *</Label>
                    <Input
                      id="studentName"
                      placeholder="Enter your name"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                    />
                  </div>

                  {/* ✅ PHONE FIELD (UI SAME STYLE) */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pickupTime">
                      Pickup Time{' '}
                      <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="pickupTime"
                      placeholder="e.g., 11:30 AM"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                    />
                  </div>
                </div>

                {/* TOTAL */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{total}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-semibold">Total</span>
                    <span className="font-display text-2xl font-bold text-primary">
                      ₹{total}
                    </span>
                  </div>
                </div>

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Pay at the counter when you collect your order
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CartPage;