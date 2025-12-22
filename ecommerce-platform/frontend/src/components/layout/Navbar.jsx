import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext'; // Import Cart Logic

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart(); // Get the "Count" from our new logic
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-wide hover:text-gray-300 transition">
          ShopAdvanced
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="hover:text-blue-400 transition font-medium">Home</Link>
          
          {user ? (
            <>
              {/* Show "Cart (3)" if logged in */}
              <Link to="/checkout" className="relative hover:text-blue-400 transition font-medium">
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-4 bg-blue-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              <button 
                onClick={handleLogout} 
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-bold transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-blue-400 transition font-medium">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;