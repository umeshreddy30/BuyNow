import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Checkout from './pages/Checkout';
import Dashboard from './pages/admin/Dashboard';

// --- Protected Route Component ---
// This checks if a user is logged in before letting them see a page
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="p-4">Loading user data...</div>;
  
  if (!user) {
    // If not logged in, redirect to Login page
    return <Navigate to="/login" replace />;
  }
  
  // Optional: If you had an 'isAdmin' flag in your user object, you would check it here
  // if (adminOnly && !user.isAdmin) return <Navigate to="/" />;

  return children;
};

// --- Main App Component ---
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          {/* 1. Navbar is visible on all pages */}
          <Navbar />
          
          {/* 2. Toaster handles the popup notifications globally */}
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              duration: 4000,
              style: {
                background: '#333',
                color: '#fff',
              },
            }}
          />

          <div className="bg-gray-50 min-h-screen">
            <Routes>
              {/* --- Public Routes (Anyone can see) --- */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              
              {/* --- Protected Routes (Must be logged in) --- */}
              <Route 
                path="/checkout" 
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;