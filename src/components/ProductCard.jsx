import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (

    <div className="border p-4 rounded shadow flex flex-col justify-between">

      <img
        src={product.image}
        className="h-40 mx-auto object-contain"
        alt={product.title}
      />

      <h3 className="text-sm mt-2 line-clamp-2">
        {product.title}
      </h3>

      <p className="font-bold mt-2">
        ${product.price}
      </p>

      <div className="flex gap-2 mt-3">

        <Link
          to={`/product/${product.id}`}
          className="text-blue-500 border px-2 py-1 rounded"
        >
          Details
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="bg-green-500 text-white px-2 py-1 rounded"
        >
          Add to Cart
        </button>

      </div>

    </div>

  );
}

export default ProductCard;