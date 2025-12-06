import product from "@/data/product";

export default function ProductImage() {
  return (
    <img
      src={product.image}
      alt="product"
      className="w-full rounded-xl shadow-lg"
    />
  );
}
