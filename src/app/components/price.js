import product from "@/data/product";

export default function Price() {
  return (
    <h3 className="text-xl text-green-600">
      {product.price}
    </h3>
  );
}
