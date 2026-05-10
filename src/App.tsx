import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProductList } from './pages/ProductList'; // Pindahkan code list sebelumnya ke sini
import { ProductDetail } from './pages/ProductDetail';
import { CartModal } from './components/CartModal';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
          <CartModal />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}