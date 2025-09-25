"use client";
import { useParams } from "next/navigation";
import { products } from "../../../data/products";
import { useCart } from "../../../context/CartContext";
import Button from "../../../components/Button";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="p-6">Product not found.</p>;

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <img src={product.image} alt={product.title} className="rounded-lg mb-6" />
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p className="text-gray-600 mt-4">{product.description}</p>
      <p className="text-xl font-semibold mt-4">${product.price}</p>
      <Button onClick={() => addToCart(product)}>Add to Cart</Button>
    </div>
  );
}
