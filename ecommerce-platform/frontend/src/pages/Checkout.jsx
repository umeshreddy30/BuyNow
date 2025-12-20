import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartTotal, cart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      // 1. Create Order on Backend
      const { data: order } = await api.post('/payments/create-order', {
        amount: cartTotal
      });

      // 2. Configure Razorpay Options
      const options = {
        key: "rzp_test_YOUR_KEY_ID_HERE", // Paste your Key ID here
        amount: order.amount,
        currency: "INR",
        name: "ShopAdvanced",
        description: "Test Transaction",
        order_id: order.id, // Order ID from backend
        handler: async function (response) {
          // 3. Verify Payment on Backend after success
          try {
            await api.post('/payments/verify', {
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
              signature: response.razorpay_signature,
            });
            alert("Payment Successful!");
            navigate('/admin'); // Redirect to dashboard or success page
          } catch (err) {
            alert("Payment verification failed");
          }
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#3399cc"
        }
      };

      // 4. Open the Razorpay Modal
      const rzp1 = new window.Razorpay(options);
      rzp1.open();

    } catch (error) {
      console.error("Payment failed", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-lg text-center">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-xl mb-4">Total: ₹{cartTotal}</h2>
        <button 
          onClick={handlePayment}
          className="bg-blue-600 text-white px-6 py-3 rounded font-bold hover:bg-blue-700 w-full"
        >
          Pay with Razorpay
        </button>
      </div>
    </div>
  );
};

export default Checkout;