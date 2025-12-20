import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">ShopAdvanced</Link>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          {user ? (
             <button onClick={logout} className="hover:text-gray-300">Logout</button>
          ) : (
             <Link to="/login" className="hover:text-gray-300">Login</Link>
          )}
          <Link to="/checkout" className="bg-blue-600 px-3 py-1 rounded">
            Cart ({cart.reduce((acc, item) => acc + item.qty, 0)})
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;