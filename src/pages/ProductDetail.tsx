import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useCartStore } from '../store/useCartStore';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((s) => s.addToCart);

  const { data: p, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
      return data;
    },
  });

  if (isLoading) return <div className="p-20 text-center">Loading details...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-6 hover:text-blue-600 transition">
        <ArrowLeft size={20} /> Back to Gallery
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        <img src={p.images[0]} alt={p.title} className="w-full rounded-2xl shadow-lg object-cover h-[500px]" />
        
        <div className="flex flex-col justify-center">
          <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">{p.category.name}</span>
          <h1 className="text-4xl font-bold mt-2 mb-4">{p.title}</h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">{p.description}</p>
          
          <div className="flex items-center justify-between mb-8">
            <span className="text-3xl font-bold text-slate-900">${p.price}</span>
          </div>

          <button 
            onClick={() => addToCart(p)}
            className="flex items-center justify-center gap-3 bg-blue-600 text-white py-4 px-8 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200"
          >
            <ShoppingCart size={22} /> Add to Shopping Cart
          </button>
        </div>
      </div>
    </div>
  );
};