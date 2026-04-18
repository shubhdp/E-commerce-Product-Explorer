import { useParams } from "react-router-dom";
import { useEffect,useState,useContext } from "react";
import { fetchProductById } from "../services/api";
import { CartContext } from "../context/CartContext";

function ProductDetails(){

 const {id}=useParams();
 const [product,setProduct]=useState(null);

 const {addToCart}=useContext(CartContext);

 useEffect(()=>{
  fetchProductById(id).then(res=>setProduct(res.data));
 },[id]);

 if(!product) return <p>Loading...</p>;

 return(

 <div className="p-6">

 <img src={product.image} className="h-60"/>

 <h2 className="text-xl">{product.title}</h2>

 <p>{product.description}</p>

 <p className="font-bold">${product.price}</p>

 <button
  onClick={()=>addToCart(product)}
  className="bg-green-500 text-white px-4 py-2 rounded mt-3"
 >
 Add to Cart
 </button>

 </div>
 );
}

export default ProductDetails;