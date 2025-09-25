"use client";

import { useCart } from "@/context/CartContext";
import Button from "@/components/Button";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow"
            >
              <div>
                <h2 className="font-bold">{item.title}</h2>
                <p className="text-gray-600">${item.price}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
  <Button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
  <span className="px-3">{item.quantity}</span>
  <Button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
</div>

                <Button onClick={() => removeFromCart(item.id)}>Remove</Button>
              </div>
            </div>
          ))}

          <div className="text-right font-bold text-xl mt-6">
            Total: ${total}
          </div>

          <div className="text-right mt-4">
            <Button>Checkout</Button>
          </div>
        </div>
      )}
    </div>
  );
}
