import { useState } from 'react';
import { Homepage } from './components/Homepage';
import { ProductPage } from './components/ProductPage';
import { BlogPage } from './components/BlogPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'product' | 'blog'>('home');

  return (
    <div className="min-h-screen bg-white">
      {currentPage === 'home' && <Homepage onNavigate={setCurrentPage} />}
      {currentPage === 'product' && <ProductPage onNavigate={setCurrentPage} />}
      {currentPage === 'blog' && <BlogPage onNavigate={setCurrentPage} />}
    </div>
  );
}
