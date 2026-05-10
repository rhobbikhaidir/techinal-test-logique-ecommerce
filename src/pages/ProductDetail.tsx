import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useCartStore, type Product } from '../store/useCartStore';
import { ArrowLeft, ShoppingCart, CheckCircle2 } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((s) => s.addToCart);
  
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: p, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
      return data;
    },
  });

  const addCartFormDetail = (product: Product) => {
    addToCart(product);
    
    setShowSuccess(true);

    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (isLoading) return <div className="p-20 text-center text-blue-600 font-bold">Loading details...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 relative">
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 flex flex-col items-center shadow-2xl animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Success!</h2>
            <p className="text-slate-500 text-center mt-2">
              Item added to cart. <br /> Redirecting you back...
            </p>
          </div>
        </div>
      )}

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-6 hover:text-blue-600 transition group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
        Back to Gallery
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="overflow-hidden rounded-3xl shadow-xl bg-gray-100">
           <img src={p.images[0]} alt={p.title} className="w-full object-cover h-[500px] hover:scale-105 transition-transform duration-700" />
        </div>
        
        <div className="flex flex-col justify-center">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-xs bg-blue-50 w-fit px-3 py-1 rounded-full">{p.category.name}</span>
          <h1 className="text-4xl font-black text-slate-900 mt-4 mb-4 leading-tight">{p.title}</h1>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed italic border-l-4 border-blue-100 pl-4">"{p.description}"</p>
          
          <div className="flex items-center justify-between mb-10">
            <span className="text-4xl font-black text-blue-600">${p.price}</span>
          </div>

          <button 
            disabled={showSuccess}
            onClick={() => addCartFormDetail(p)}
            className={`flex items-center justify-center gap-3 py-5 px-8 rounded-2xl font-black text-lg transition-all shadow-xl 
              ${showSuccess 
                ? 'bg-gray-400 cursor-not-allowed text-white' 
                : 'bg-blue-600 text-white hover:bg-slate-900 hover:shadow-blue-200 active:scale-95'
              }`}
          >
            <ShoppingCart size={24} /> 
            {showSuccess ? 'Added to Cart!' : 'Add to Shopping Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};