import { X, Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { useState } from 'react';

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  variantOption?: string | null;
  product?: {
    id: number;
    name: string;
    price: number;
    imageUrl: string | null;
  };
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: number, quantity: number) => void;
  onRemoveItem: (cartItemId: number) => void;
  onCheckout: () => void;
  isLoading?: boolean;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  isLoading = false,
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  const subtotalDisplay = (subtotal / 100).toFixed(2);

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className="h-[90vh] flex flex-col bg-rose-50">
        <DrawerHeader className="border-b border-rose-200">
          <DrawerTitle className="text-2xl font-black text-rose-950">
            Your Cart
          </DrawerTitle>
        </DrawerHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-lg text-rose-700 font-semibold mb-2">Your cart is empty</p>
              <p className="text-rose-600">Start shopping to add items</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-white rounded-lg border border-rose-200 hover:border-rose-400 transition"
              >
                {/* Product Image */}
                {item.product?.imageUrl && (
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                )}

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-bold text-rose-950">{item.product?.name}</h3>
                  <p className="text-sm text-rose-600">
                    ${((item.product?.price || 0) / 100).toFixed(2)} each
                  </p>
                  {item.variantOption && (
                    <p className="text-xs text-rose-500 mt-1">Option: {item.variantOption}</p>
                  )}

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={isLoading}
                      className="p-1 hover:bg-rose-100 rounded transition disabled:opacity-50"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} className="text-rose-700" />
                    </button>
                    <span className="w-8 text-center font-semibold text-rose-950">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      disabled={isLoading}
                      className="p-1 hover:bg-rose-100 rounded transition disabled:opacity-50"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} className="text-rose-700" />
                    </button>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => onRemoveItem(item.id)}
                  disabled={isLoading}
                  className="p-2 text-red-600 hover:bg-red-50 rounded transition disabled:opacity-50"
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        {items.length > 0 && (
          <div className="border-t border-rose-200 p-4 space-y-4 bg-white">
            <div className="flex justify-between items-center text-lg font-bold text-rose-950">
              <span>Subtotal:</span>
              <span>${subtotalDisplay}</span>
            </div>
            <Button
              onClick={onCheckout}
              disabled={isLoading || items.length === 0}
              className="w-full bg-rose-700 hover:bg-rose-900 text-rose-50 font-bold py-3 rounded-lg transition"
            >
              {isLoading ? 'Processing...' : 'Proceed to Checkout'}
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-rose-300 text-rose-700 hover:bg-rose-50"
            >
              Continue Shopping
            </Button>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
