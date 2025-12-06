import product from "@/data/product";

export default function Name() {
  return (
    <h2 className="text-2xl font-bold mt-3">
      {product.name}
    </h2>
  );
}
