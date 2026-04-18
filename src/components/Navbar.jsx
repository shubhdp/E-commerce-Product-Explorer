import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Navbar() {

  const { user, logout } = useContext(AuthContext);
  const { clearCart } = useContext(CartContext);

  const handleLogout = () => {
  clearCart();
  logout();
  };

  return (

    <nav className="flex justify-between p-4 bg-gray-800 text-white">

      <h1 className="font-bold text-lg">
        Product Explorer
      </h1>

      <div className="flex gap-4 items-center">

        <Link to="/">Products</Link>

        <Link to="/cart">Cart</Link>

        {!user && <Link to="/login">Login</Link>}

        {user && (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        )}

      </div>

    </nav>

  );
}

export default Navbar;