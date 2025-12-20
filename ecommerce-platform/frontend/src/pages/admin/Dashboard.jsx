import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast'; // Modern notifications

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', stock: 0, image: '' });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const { data } = await api.get('/products');
    setProducts(data);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    const uploadToast = toast.loading("Uploading image...");

    try {
      const { data } = await api.post("/utils/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      
      // Save the Cloudinary URL to our state
      setNewProduct({ ...newProduct, image: data.url });
      toast.success("Image uploaded!", { id: uploadToast });
    } catch (error) {
      toast.error("Upload failed", { id: uploadToast });
    } finally {
      setUploading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products/', {
        ...newProduct,
        description: "Modern Product", 
        images: [newProduct.image] // Store as a list of strings
      });
      toast.success("Product added successfully!");
      loadProducts();
      setNewProduct({ name: '', price: '', category: '', stock: 0, image: '' });
    } catch (error) {
      toast.error("Failed to add product");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    // Add delete endpoint in backend if needed, for now just UI
    toast.success("Deleted (Simulation)"); 
  };

  return (
    <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight">Admin Dashboard</h1>
      
      {/* Modern Card UI */}
      <div className="bg-white p-8 rounded-2xl shadow-xl mb-10 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">Add New Product</h2>
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="space-y-4">
            <input 
              className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" 
              placeholder="Product Name" 
              value={newProduct.name}
              onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
            />
            <div className="grid grid-cols-2 gap-4">
              <input 
                className="w-full border p-3 rounded-lg" 
                placeholder="Price" 
                type="number"
                value={newProduct.price}
                onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})} 
              />
              <input 
                className="w-full border p-3 rounded-lg" 
                placeholder="Stock" 
                type="number"
                value={newProduct.stock}
                onChange={e => setNewProduct({...newProduct, stock: parseInt(e.target.value)})} 
              />
            </div>
            <input 
              className="w-full border p-3 rounded-lg" 
              placeholder="Category" 
              value={newProduct.category}
              onChange={e => setNewProduct({...newProduct, category: e.target.value})} 
            />
          </div>

          <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 hover:bg-gray-50 transition cursor-pointer relative">
            {newProduct.image ? (
              <img src={newProduct.image} alt="Preview" className="h-40 object-cover rounded-lg shadow-sm" />
            ) : (
              <div className="text-gray-400 text-center">
                <p>Click to upload image</p>
              </div>
            )}
            <input 
              type="file" 
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>

          <button 
            disabled={uploading}
            className="md:col-span-2 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-xl font-bold hover:shadow-lg transform hover:-translate-y-1 transition disabled:opacity-50"
          >
            {uploading ? "Uploading Image..." : "🚀 Launch Product"}
          </button>
        </form>
      </div>

      {/* Modern Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-5 text-gray-600 font-semibold">Product</th>
              <th className="p-5 text-gray-600 font-semibold">Category</th>
              <th className="p-5 text-gray-600 font-semibold">Price</th>
              <th className="p-5 text-gray-600 font-semibold">Status</th>
              <th className="p-5 text-right text-gray-600 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b hover:bg-gray-50 transition">
                <td className="p-5 flex items-center space-x-4">
                  <img src={p.images[0] || "https://via.placeholder.com/50"} className="w-12 h-12 rounded-lg object-cover shadow-sm" />
                  <span className="font-medium text-gray-800">{p.name}</span>
                </td>
                <td className="p-5 text-gray-600"><span className="bg-blue-100 text-blue-800 py-1 px-3 rounded-full text-xs font-bold">{p.category}</span></td>
                <td className="p-5 font-bold text-gray-800">${p.price}</td>
                <td className="p-5">
                   <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                     {p.stock > 0 ? "In Stock" : "Sold Out"}
                   </span>
                </td>
                <td className="p-5 text-right">
                  <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-700 font-semibold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;