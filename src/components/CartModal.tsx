import { useCartStore } from '../store/useCartStore';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export const CartModal = () => {
  const { cart, isModalOpen, setModalOpen, updateQuantity, removeFromCart } = useCartStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
      
      <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="text-blue-600" /> Your Cart
          </h2>
          <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400">Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <img src={item.images[0]} className="w-20 h-20 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 line-clamp-1">{item.title}</h3>
                  <p className="text-blue-600 font-bold">${item.price}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 hover:bg-gray-100"><Minus size={14}/></button>
                      <span className="px-3 py-1 bg-gray-50 text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 hover:bg-gray-100"><Plus size={14}/></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 ml-auto">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t bg-slate-50 space-y-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total Amount</span>
            <span className="text-blue-600">${subtotal.toLocaleString()}</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  );
};