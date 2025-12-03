// ============================================
// Cart Context for Smart Canteen System
// Manages shopping cart state across the app
// ============================================

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { MenuItem, CartItem } from '@/types/canteen';
import { toast } from '@/hooks/use-toast';

/**
 * Cart context interface defining all available cart operations.
 */
interface CartContextType {
  items: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  getItemQuantity: (itemId: number) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * CartProvider wraps the app and provides cart functionality to all components.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  /**
   * Add an item to the cart.
   * If item already exists, increment its quantity.
   */
  const addToCart = useCallback((item: MenuItem) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      
      if (existingItem) {
        // Item exists, increment quantity
        toast({
          title: 'Added to cart',
          description: `${item.name} quantity updated`,
        });
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      
      // New item, add to cart with quantity 1
      toast({
        title: 'Added to cart',
        description: `${item.name} added to your cart`,
      });
      return [...prevItems, { ...item, quantity: 1 }];
    });
  }, []);

  /**
   * Remove an item completely from the cart.
   */
  const removeFromCart = useCallback((itemId: number) => {
    setItems((prevItems) => {
      const item = prevItems.find((i) => i.id === itemId);
      if (item) {
        toast({
          title: 'Removed from cart',
          description: `${item.name} removed from your cart`,
        });
      }
      return prevItems.filter((i) => i.id !== itemId);
    });
  }, []);

  /**
   * Update the quantity of a specific item.
   * If quantity becomes 0 or less, remove the item.
   */
  const updateQuantity = useCallback((itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  /**
   * Clear all items from the cart.
   */
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  /**
   * Calculate the total price of all items in the cart.
   */
  const getTotal = useCallback(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  /**
   * Get the total number of items in the cart.
   */
  const getItemCount = useCallback(() => {
    return items.reduce((count, item) => count + item.quantity, 0);
  }, [items]);

  /**
   * Get the quantity of a specific item in the cart.
   */
  const getItemQuantity = useCallback((itemId: number) => {
    const item = items.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  }, [items]);

  const value: CartContextType = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/**
 * Custom hook to access cart context.
 * Throws error if used outside CartProvider.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
