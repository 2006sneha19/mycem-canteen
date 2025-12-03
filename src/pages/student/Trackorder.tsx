import { useEffect, useState } from "react";
import { getOrderById } from "@/services/api";
import type { Order } from "@/types/canteen";
import { toast } from "@/hooks/use-toast";

const POLL_INTERVAL_MS = 5000; // 5 seconds

// use plain string keys instead of OrderStatus
const statusMessages: Record<string, string> = {
  pending: "Your order is received and in queue.",
  preparing: "Your order is being prepared 🍳",
  ready: "Your order is ready for pickup ✅",
  completed: "Your order has been collected. Thank you! 🙌",
};

export default function Trackorder() {
  const [order, setOrder] = useState<Order | null>(null);
  const [currentStatus, setCurrentStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("lastOrderId");
    if (!stored) {
      setLoading(false);
      return;
    }

    const orderId = Number(stored);
    if (!orderId) {
      setLoading(false);
      return;
    }

    let interval: number | undefined;

    async function fetchAndWatch() {
      try {
        const latest = await getOrderById(orderId);
        setOrder(latest as Order);

        const latestStatus = String(latest.status).toLowerCase();

        if (currentStatus === null) {
          setCurrentStatus(latestStatus);
        } else if (latestStatus !== currentStatus) {
          setCurrentStatus(latestStatus);

          toast({
            title: `Order status: ${latestStatus.toUpperCase()}`,
            description:
              statusMessages[latestStatus] ??
              "Your order status has been updated.",
          });
        }
      } catch (err) {
        console.error("Failed to fetch order", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAndWatch();
    interval = window.setInterval(fetchAndWatch, POLL_INTERVAL_MS);

    return () => {
      if (interval) {
        window.clearInterval(interval);
      }
    };
  }, [currentStatus]);

  if (loading) {
    return <div className="p-4">Loading your order status...</div>;
  }

  if (!order) {
    return <div className="p-4">No active order found.</div>;
  }

  const statusLower = String(order.status).toLowerCase();
  const message =
    statusMessages[statusLower] ??
    "Your order is being processed. Please wait.";

  return (
    <div className="p-4 space-y-2">
      <h2 className="font-display text-xl font-semibold">Order Status</h2>
      <p>
        <strong>Order ID:</strong> {order.id}
      </p>
      <p>
        <strong>Name:</strong> {order.student_name}
      </p>
      <p>
        <strong>Current Status:</strong> {String(order.status).toUpperCase()}
      </p>
      <p className="text-sm text-muted-foreground">
        {message}
      </p>
    </div>
  );
}
