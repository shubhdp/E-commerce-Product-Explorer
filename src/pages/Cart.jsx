import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart(){

 const {cart,removeFromCart}=useContext(CartContext);

 const total = cart.reduce(
  (sum,item)=>sum + item.price * item.quantity,
  0
 );

 const handleBuy = () => {
  alert("Order placed successfully!");

  localStorage.removeItem("cart");
  window.location.reload();
 };

 return(

 <div className="p-6">

 <h2 className="text-xl">Cart</h2>

 {cart.map(item=>(

 <div key={item.id} className="border p-2 mb-2">

 <h4>{item.title}</h4>

 <p>Qty: {item.quantity}</p>

 <button
  onClick={()=>removeFromCart(item.id)}
  className="text-red-500"
 >
 Remove
 </button>

 </div>

 ))}

 <h3 className="mt-4 font-bold">
 Total: ${total}
 </h3>

 <button
  onClick={handleBuy}
  className="bg-green-500 text-white px-4 py-2 rounded mt-4"
 >
  Buy Now
</button>

 </div>

 );
}

export default Cart;