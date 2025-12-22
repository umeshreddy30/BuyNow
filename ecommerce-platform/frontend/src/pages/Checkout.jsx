import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // --- 1. Function to Load Razorpay Script ---
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // --- 2. Handle Payment Click ---
  const handlePayment = async () => {
    if (cartItems.length === 0) return toast.error("Your cart is empty");

    // Load Razorpay
    const res = await loadRazorpay();
    if (!res) {
      toast.error('Razorpay failed to load. Check your internet connection.');
      return;
    }

    // Razorpay Options
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Reads the key from .env
      amount: cartTotal * 100, // Amount must be in paise (₹500 = 50000)
      currency: "INR",
      name: "ShopAdvanced",
      description: "Complete your purchase",
      image: "https://cdn-icons-png.flaticon.com/512/4290/4290854.png", // App Logo
      
      // Handler: What happens AFTER payment succeeds
      handler: function (response) {
        toast.success(`Payment Successful! ID: ${response.razorpay_payment_id}`);
        
        // 1. Clear the cart
        clearCart();
        // 2. Redirect to Home Page
        navigate('/');
      },
      prefill: {
        name: user?.full_name || "Guest User",
        email: user?.email || "user@example.com",
        contact: "9999999999" // Dummy number for testing
      },
      theme: {
        color: "#2563EB" // Blue theme color
      }
    };

    // Open the Payment Window
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  // --- Empty Cart View ---
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold">
          Start Shopping
        </button>
      </div>
    );
  }

  // --- Main Cart View ---
  return (
    <div className="container mx-auto p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT SIDE: Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
              <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
                <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover"/>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                <p className="text-blue-600 font-bold mt-1">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => updateQuantity(item._id, -1)} className="w-8 h-8 bg-gray-200 rounded-lg font-bold">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, 1)} className="w-8 h-8 bg-gray-200 rounded-lg font-bold">+</button>
              </div>
              <button onClick={() => removeFromCart(item._id)} className="text-red-500 text-sm font-bold">Remove</button>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE: Payment Section */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-bold">Free</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-gray-900 pt-4 border-t">
                <span>Total</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>

            {/* THE PAYMENT BUTTON */}
            <button 
              onClick={handlePayment}
              className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition shadow-xl"
            >
              Proceed to Payment
            </button>
            
            <p className="text-xs text-center text-gray-400 mt-4">
              Secured by Razorpay
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;