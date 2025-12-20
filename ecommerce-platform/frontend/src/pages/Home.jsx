import { useEffect, useState } from 'react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products", error);
        toast.error("Could not load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`Added ${product.name} to cart!`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-800 tracking-tight">
        Latest Collection
      </h1>

      {products.length === 0 ? (
        <div className="text-center text-gray-500 text-xl mt-10">
          No products found. check back later!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product._id} 
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              {/* --- Image Section --- */}
              <div className="h-64 overflow-hidden relative group">
                <img 
                  src={product.images?.[0] || "https://placehold.co/600x400?text=No+Image"} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500 ease-in-out" 
                />
                {/* Overlay Badge for Stock */}
                {product.stock <= 0 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>
              
              {/* --- Details Section --- */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-lg font-bold text-gray-800 line-clamp-1" title={product.name}>
                    {product.name}
                  </h2>
                  <span className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>
                
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
                  {product.description || "No description available."}
                </p>
                
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                  <span className="text-2xl font-extrabold text-blue-600">
                    ₹{product.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock <= 0}
                    className={`px-4 py-2 rounded-lg font-semibold transition transform active:scale-95 ${
                      product.stock > 0 
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg" 
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {product.stock > 0 ? "Add to Cart" : "Sold Out"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;