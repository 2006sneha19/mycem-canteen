// ============================================
// API Service Layer for Smart Canteen System
// Handles all communication with FastAPI backend
// ============================================

import {
  MenuItem,
  MenuItemCreate,
  MenuItemUpdate,
  Order,
  OrderCreate,
  OrderStatus,
} from '@/types/canteen';

// Backend API base URL - change this if your backend runs on a different port
const API_BASE_URL = 'http://127.0.0.1:8000';

// ...

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE_URL}/upload-image/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload image");
  }

  const data = await res.json();

  // backend sends "/images/filename" → turn into full URL
  if (typeof data.url === "string") {
    return data.url.startsWith("http")
      ? data.url
      : `${API_BASE_URL}${data.url}`;
  }

  throw new Error("Invalid response from image upload");
}


/**
 * Generic fetch wrapper with error handling.
 * All API calls go through this function.
 */
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `API Error: ${response.status}`);
  }

  return response.json();
}

// ============================================
// MENU API ENDPOINTS
// ============================================

/**
 * Get all menu items.
 * @param availableOnly - If true, only returns available items (for students)
 */
export async function getMenuItems(availableOnly = false): Promise<MenuItem[]> {
  const endpoint = availableOnly ? '/menu/?available_only=true' : '/menu/';
  return fetchApi<MenuItem[]>(endpoint);
}

/**
 * Get a single menu item by ID.
 */
export async function getMenuItem(id: number): Promise<MenuItem> {
  return fetchApi<MenuItem>(`/menu/${id}`);
}

/**
 * Create a new menu item (Admin only).
 */
export async function createMenuItem(item: MenuItemCreate): Promise<MenuItem> {
  return fetchApi<MenuItem>('/menu/', {
    method: 'POST',
    body: JSON.stringify(item),
  });
}

/**
 * Update an existing menu item (Admin only).
 */
export async function updateMenuItem(
  id: number,
  item: MenuItemUpdate
): Promise<MenuItem> {
  return fetchApi<MenuItem>(`/menu/${id}`, {
    method: 'PUT',
    body: JSON.stringify(item),
  });
}

/**
 * Delete a menu item (Admin only).
 */
export async function deleteMenuItem(id: number): Promise<void> {
  await fetchApi<void>(`/menu/${id}`, {
    method: 'DELETE',
  });
}

// ============================================
// ORDER API ENDPOINTS
// ============================================

/**
 * Get all orders (Admin only).
 * Returns orders in reverse chronological order.
 */
export async function getOrders(): Promise<Order[]> {
  return fetchApi<Order[]>('/orders/');
}
export async function getOrderById(orderId: number): Promise<Order> {
  return fetchApi<Order>(`/orders/${orderId}`);
}

/**
 * Create a new order.
 * This is called when a student places an order from the cart.
 */
export async function createOrder(order: OrderCreate): Promise<Order> {
  return fetchApi<Order>('/orders/', {
    method: 'POST',
    body: JSON.stringify(order),
  });
}

/**
 * Update an order's status (Admin only).
 * @param orderId - The order ID to update
 * @param status - New status: 'Pending', 'Completed', or 'Collected'
 */
export async function updateOrderStatus(
  orderId: number,
  status: OrderStatus
): Promise<Order> {
  const normalized = String(status).toLowerCase();
  return fetchApi<Order>(`/orders/${orderId}?status=${encodeURIComponent(normalized)}`, {
    method: 'PUT',
  });
}


/**
 * Delete an order (Admin only).
 */
export async function deleteOrder(orderId: number): Promise<void> {
  await fetchApi<void>(`/orders/${orderId}`, {
    method: 'DELETE',
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Check if the backend is reachable.
 * Useful for showing connection status to users.
 */
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Default placeholder image for menu items without images.
 */
export const DEFAULT_FOOD_IMAGE = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';

/**
 * Get image URL with fallback to default.
 */
export function getImageUrl(image: string | null | undefined): string {
  return image || DEFAULT_FOOD_IMAGE;
}
