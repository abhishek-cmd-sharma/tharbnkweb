import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, Star, Tag, History, X, Plus, Minus, Trash2, 
  CheckCircle, Loader2 
} from 'lucide-react';
import apiService from '../../services/apiService';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import config from '../../config';
const Store = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [loadingProducts, setLoadingProducts] = useState(true);
  
  // Modals / Overlays state
  const [cartOpen, setCartOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  const BASE_IMG_URL = config.API_URL;

  useEffect(() => {
    fetchProducts();
    fetchCart();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      const res = await apiService.get('/api/products');
      console.log('PRODUCTS API RESP:', res);
      if (res && res.products) {
        setProducts(res.products);
      } else if (res && res.data) {
        setProducts(res.data);
      } else if (Array.isArray(res)) {
        setProducts(res);
      } else {
        setErrorMsg('No products array found in response: ' + JSON.stringify(res));
        setProducts([]);
      }
    } catch (err) {
      setErrorMsg(err.message || JSON.stringify(err));
      console.error("Failed to fetch products:", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await apiService.get('/api/cart');
      if (res && res.items) {
        setCart(res.items);
      }
    } catch (err) {
      console.error("Failed to fetch cart");
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await apiService.get('/api/myorders');
      if (Array.isArray(res)) {
        setOrders(res);
      }
    } catch (err) {
      console.error("Failed to fetch orders");
    }
  };

  // Cart Actions
  const addToCart = async (product) => {
    try {
      await apiService.post('/api/cart', {
        productId: product._id,
        name: product.name,
        price: product.price,
      });
      toast.success('Added to cart');
      fetchCart();
    } catch (err) {
      toast.error(err?.message || 'Failed to add to cart');
    }
  };

  const updateCartQty = async (productId, qty, stock) => {
    if (qty > stock) return toast.error(`Only ${stock} items available`);
    if (qty <= 0) return removeCartItem(productId);

    try {
      await apiService.put('/api/cart/update', { productId, quantity: qty });
      fetchCart();
    } catch (err) {
      toast.error('Failed to update quantity');
    }
  };

  const removeCartItem = async (productId) => {
    try {
      await apiService.post('/api/cart/remove', { productId });
      toast.success('Item removed');
      fetchCart();
    } catch (err) {
      toast.error('Failed to remove item');
    }
  };

  // Derived State
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.quantity * i.price, 0);
  const categories = ['All', ...new Set(products.map(p => p.category))].filter(Boolean);
  const filteredProducts = selectedCategory === 'All' ? products : products.filter(p => p.category === selectedCategory);

  // Render Image properly
  const getImageUrl = (img) => {
    if (!img) return null;
    if (img.startsWith('http')) return img;
    return `${BASE_IMG_URL}/${img}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 relative pb-20">
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Store Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">TharBnk Store</h1>
            <p className="text-gray-500 font-medium mt-1">Premium Hardware & Accessories for Merchants</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setOrdersOpen(true)}
              className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition"
            >
              <History size={20} /> <span className="hidden sm:inline">My Orders</span>
            </button>
            <button 
              onClick={() => { setCartOpen(true); }}
              className="bg-blue-600 text-white p-3 rounded-xl shadow-lg shadow-blue-200 relative hover:bg-blue-700 transition"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Promo Banner */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 rounded-2xl p-10 text-white mb-10 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold mb-3">50% OFF on Micro ATM</h2>
            <p className="opacity-90 mb-6 text-lg max-w-md">Upgrade your shop with the latest payment technology. Limited time offer.</p>
            <button className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform">
              Shop Now
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-full bg-white opacity-10 transform skew-x-12 translate-x-16"></div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-3 mb-8 hide-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition shadow-sm ${
                selectedCategory === cat 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 break-all">
            <strong>Error Debug:</strong> {errorMsg}
          </div>
        )}

        {/* Product Grid */}
        {loadingProducts ? (
          <div className="flex flex-col items-center justify-center py-20">
             <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
             <p className="text-gray-500 font-bold">Loading products...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col">
                <div className="h-56 bg-gray-50 flex items-center justify-center p-6 relative">
                  {product.stock <= 0 && (
                     <div className="absolute top-3 left-3 bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">Out of Stock</div>
                  )}
                  {product.image ? (
                    <img src={getImageUrl(product.image)} alt={product.name} className="h-full object-contain mix-blend-multiply group-hover:scale-110 transition duration-500" />
                  ) : (
                    <Tag size={48} className="text-gray-300" />
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-wider">{product.category}</span>
                    <div className="flex items-center gap-1 text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded">
                      <Star size={12} fill="currentColor" /> 4.5
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg leading-tight mb-2 flex-1">{product.name}</h3>
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                    <span className="text-2xl font-extrabold text-gray-900">₹{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      disabled={product.stock <= 0}
                      className={`px-5 py-2.5 rounded-xl font-bold text-sm transition ${
                        product.stock > 0 
                          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg' 
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {product.stock > 0 ? 'Add' : 'Empty'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <Tag size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-700">No Products Found</h3>
            <p className="text-gray-500 mt-2">Try selecting a different category.</p>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* CART & CHECKOUT SLIDE-OVER MODAL */}
      {/* ======================================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-left">
            
            {/* Slide-over Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-extrabold text-gray-900">Your Cart</h2>
              </div>
              <button onClick={() => setCartOpen(false)} className="text-gray-400 hover:text-gray-800 bg-gray-100 p-2 rounded-full">
                <X size={20} />
              </button>
            </div>

            {/* Slide-over Body */}
            <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
                <>
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                        <ShoppingCart size={40} className="text-gray-400" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">Your cart is empty</h3>
                      <p className="text-gray-500 mt-2">Looks like you haven't added anything yet.</p>
                      <button onClick={() => setCartOpen(false)} className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">
                        Start Shopping
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => {
                        const product = typeof item.product === 'object' ? item.product : null;
                        const stock = product ? product.stock : 99;
                        const img = product ? getImageUrl(product.image) : null;
                        return (
                          <div key={item._id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
                            <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center p-2">
                              {img ? <img src={img} alt={item.name} className="max-w-full max-h-full object-contain" /> : <Tag className="text-gray-300" />}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                              <div className="text-blue-600 font-extrabold mt-1">₹{item.price}</div>
                              <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                                  <button onClick={() => updateCartQty(product?._id || item.productId || item.product, item.quantity - 1, stock)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-gray-600">
                                    <Minus size={14} />
                                  </button>
                                  <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                                  <button onClick={() => updateCartQty(product?._id || item.productId || item.product, item.quantity + 1, stock)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-gray-600">
                                    <Plus size={14} />
                                  </button>
                                </div>
                                <button onClick={() => removeCartItem(product?._id || item.productId || item.product)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition">
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </>

            </div>

            {/* Slide-over Footer / Checkout Button */}
            <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
              {cart.length > 0 && (
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-500 font-medium">Total Amount</span>
                  <span className="text-2xl font-extrabold text-gray-900">₹{cartTotal.toFixed(2)}</span>
                </div>
              )}
              
                <button 
                  onClick={() => {
                    if(cart.length === 0) return toast.error("Cart is empty");
                    setCartOpen(false);
                    // Determine allowed methods from cart
                    let allowedMethods = ['ONLINE', 'COD', 'WALLET'];
                    cart.forEach(item => {
                        const product = typeof item.product === 'object' ? item.product : null;
                        if (product && product.allowedPaymentMethods && Array.isArray(product.allowedPaymentMethods)) {
                            allowedMethods = allowedMethods.filter(m => product.allowedPaymentMethods.includes(m));
                        }
                    });
                    navigate('/store/address', { state: { cartTotal, allowedPaymentMethods: allowedMethods } });
                  }}
                  disabled={cart.length === 0}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
                >
                  Proceed to Checkout
                </button>
            </div>
          </div>
        </div>
      )}


      {/* ======================================================== */}
      {/* ORDERS HISTORY MODAL */}
      {/* ======================================================== */}
      {ordersOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOrdersOpen(false)}></div>
          <div className="relative w-full max-w-2xl bg-gray-50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-fade-in-up">
            <div className="flex items-center justify-between p-6 bg-white border-b border-gray-100">
              <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2"><History className="text-blue-600"/> Order History</h2>
              <button onClick={() => setOrdersOpen(false)} className="text-gray-400 hover:text-gray-800 bg-gray-100 p-2 rounded-full">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {orders.length === 0 ? (
                <div className="text-center py-16">
                  <History size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-bold text-gray-700">No orders found</h3>
                  <p className="text-gray-500 mt-1">You haven't placed any orders yet.</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order._id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Order ID</p>
                        <p className="font-mono font-bold text-gray-900">#{order.orderId || order._id.substring(0,8)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Date</p>
                        <p className="font-medium text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="px-6 py-8 border-b border-gray-100">
                      <div className="flex items-center justify-between relative">
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
                        
                        {['Pending', 'Shipped', 'Delivered'].map((step, idx) => {
                          const steps = ['Pending', 'Shipped', 'Delivered'];
                          const currentStatus = order.status || 'Pending';
                          const currentIndex = steps.indexOf(currentStatus);
                          const isActive = idx <= currentIndex;
                          const isCurrent = idx === currentIndex;
                          
                          return (
                            <div key={step} className="relative z-10 flex flex-col items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition ${isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                {isActive ? <CheckCircle size={14} /> : <span className="w-2 h-2 rounded-full bg-white"></span>}
                              </div>
                              <span className={`absolute top-10 text-xs font-bold ${isCurrent ? 'text-blue-600' : isActive ? 'text-gray-800' : 'text-gray-400'}`}>{step}</span>
                            </div>
                          )
                        })}
                        {/* Dynamic Progress Line */}
                        <div className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 z-0 transition-all duration-500" style={{ width: order.status === 'Delivered' ? '100%' : order.status === 'Shipped' ? '50%' : '0%' }}></div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h4 className="text-sm font-bold text-gray-800 mb-4">Items</h4>
                      <div className="space-y-4">
                        {(order.items || []).map((item, idx) => (
                          <div key={idx} className="flex gap-4">
                            <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center p-2 border border-gray-100">
                              {item.product?.image ? <img src={getImageUrl(item.product.image)} alt={item.name} className="max-w-full max-h-full object-contain" /> : <Tag className="text-gray-300" />}
                            </div>
                            <div className="flex-1 flex justify-between items-start">
                              <div>
                                <h5 className="font-bold text-gray-800 text-sm leading-snug">{item.name}</h5>
                                <p className="text-xs text-gray-500 mt-1">Qty: {item.qty || item.quantity}</p>
                              </div>
                              <div className="text-right">
                                <span className="font-bold text-gray-900">₹{item.price * (item.qty || item.quantity)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-blue-50/50 px-6 py-4 flex justify-between items-center border-t border-blue-100">
                      <div>
                        <span className="text-xs text-gray-500 font-bold uppercase">Payment</span>
                        <p className="font-bold text-blue-800 text-sm">{order.paymentMethod}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 font-bold uppercase">Total</span>
                        <p className="font-extrabold text-blue-600 text-lg">₹{(order.totalAmount || 0).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Styles for Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideLeft { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-slide-left { animation: slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fade-in-up { animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fade-in { animation: fadeIn 0.4s ease-in; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

export default Store;