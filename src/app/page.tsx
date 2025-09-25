import Header from "../components/Header";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  return (
    <div>
      <Header />
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
