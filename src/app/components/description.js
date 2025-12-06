import product from "@/data/product";

export default function Description() {
  return (
    <p className="text-gray-700 mt-2">
      {product.description}
    </p>
  );
}
