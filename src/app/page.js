import Name from "@/app/components/name";
import Price from "@/app/components/price";
import Description from "@/app/components/description";
import ProductImage from "./components/ProductImage";
import product from "@/data/product";


const firstName = ""; // add your name to test

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center p-5">

      <div className="bg-white w-80 rounded-xl shadow-xl p-5">
        <ProductImage />
        <Name />
        <Price />
        <Description />
      </div>

      <h2 className="text-2xl mt-5">
        Hello, {firstName ? firstName : "there!"}
      </h2>

      {firstName && (
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT5oh1Kt8GVl_DWd-S3VYJSJ4tmNdtVlM2wA&s"
          className="w-40 mt-3 rounded-full shadow-lg"
          alt="greeting"
        />
      )}
    </div>
  );
}
