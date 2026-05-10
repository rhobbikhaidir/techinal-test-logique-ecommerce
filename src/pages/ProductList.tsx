import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { Search, ShoppingCart, Eye, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

export const ProductList = () => {
  const addToCart = useCartStore((s) => s.addToCart);
  const setModalOpen = useCartStore((s) => s.setModalOpen);
  const cartCount = useCartStore((s) => s.cart.length);

  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('0');
  const [maxPrice, setMaxPrice] = useState('1000');
  const [offset, setOffset] = useState(0);
  const limit = 12; 

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', search, minPrice, maxPrice, offset],
    queryFn: async () => {
      const params = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        price_min: minPrice,
        price_max: maxPrice,
      });

      if (search) params.append('title', search);

      const { data } = await axios.get(`https://api.escuelajs.co/api/v1/products?${params.toString()}`);
      return data;
    },
  });

  const handleNextPage = () => setOffset((prev) => prev + limit);
  const handlePrevPage = () => setOffset((prev) => Math.max(0, prev - limit));

  return (
    <div className="max-w-7xl mx-auto p-6">
      <header className="mb-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">SHOP EXPLORER</h1>
            <p className="text-slate-500">Premium collection for your lifestyle.</p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="relative p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all cursor-pointer"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[250px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search product..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 transition"
              onChange={(e) => { setSearch(e.target.value); setOffset(0); }}
            />
          </div>

          <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
            <SlidersHorizontal size={16} className="text-slate-500" />
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => { setMinPrice(e.target.value); setOffset(0); }}
                className="w-16 bg-transparent text-sm font-bold outline-none"
              />
              <span className="text-slate-300">-</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(e.target.value); setOffset(0); }}
                className="w-16 bg-transparent text-sm font-bold outline-none"
              />
            </div>
          </div>
        </div>
      </header>
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(limit)].map((_, i) => (
            <div key={i} className="h-80 bg-slate-100 animate-pulse rounded-3xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products?.map((product: any) => (
              <div key={product.id} className="group bg-white rounded-3xl p-3 border border-transparent hover:border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="relative h-60 rounded-2xl overflow-hidden mb-4">
                  <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <Link to={`/product/${product.id}`} className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye size={18} />
                  </Link>
                </div>
                <div className="px-2">
                  <h3 className="font-bold text-slate-800 truncate">{product.title}</h3>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xl font-black text-blue-600">${product.price}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="p-2 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors cursor-pointer"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-6 mt-12 mb-20">
            <button
              onClick={handlePrevPage}
              disabled={offset === 0}
              className="p-3 rounded-2xl border border-slate-200 disabled:opacity-30 hover:bg-slate-50 transition"
            >
              <ChevronLeft />
            </button>
            <span className="font-bold text-slate-600">Page {(offset / limit) + 1}</span>
            <button
              onClick={handleNextPage}
              disabled={products?.length < limit}
              className="p-3 rounded-2xl border border-slate-200 disabled:opacity-30 hover:bg-slate-50 transition"
            >
              <ChevronRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
};