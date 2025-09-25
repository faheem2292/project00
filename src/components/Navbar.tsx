"use client";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();
  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-2xl font-bold">GameStore</Link>
        <div className="flex space-x-6">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/cart">Cart ({cart.length})</Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
