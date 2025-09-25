"use client";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import Button from "./Button";
import Link from "next/link";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col">
      <img src={product.image} alt={product.title} className="rounded-lg mb-4 h-40 object-cover" />
      <h2 className="font-bold text-lg">{product.title}</h2>
      <p className="text-gray-600 text-sm flex-grow">{product.description}</p>
      <p className="font-semibold mt-2">${product.price}</p>
      <div className="flex gap-2 mt-3">
        <Button onClick={() => addToCart(product)}>Add to Cart</Button>
        <Link
          href={`/products/${product.id}`}
          className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
        >
          View
        </Link>
      </div>
    </div>
  );
};
export default ProductCard;
