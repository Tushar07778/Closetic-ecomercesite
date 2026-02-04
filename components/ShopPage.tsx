
import React, { useState } from 'react';
import { Product, WeddingRole } from '../types';

interface ShopPageProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ products, onProductClick, onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | WeddingRole>('All');
  const categories: ('All' | WeddingRole)[] = ['All', 'Bride', 'Groom', 'Mother', 'Father', 'Sister', 'Brother'];

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.weddingRole === activeCategory);

  return (
    <div className="bg-brand-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <header className="mb-20 pt-20">
          <h1 className="text-5xl md:text-7xl font-serif font-medium text-brand-900 mb-4">Wedding Collections</h1>
          <p className="text-brand-900/60 mb-8 max-w-2xl">Curated ensembles for every family member. From the bride and groom to parents and siblings.</p>
          <div className="flex flex-wrap gap-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[11px] font-bold uppercase tracking-[0.3em] pb-2 transition-all border-b-2 ${activeCategory === cat ? 'text-brand-900 border-brand-500' : 'text-gray-300 border-transparent hover:text-brand-900'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
          {filtered.map((product, idx) => (
            <div key={product.id} className="group animate-card-reveal" style={{ animationDelay: `${idx * 0.05}s` }}>
              <div className="aspect-[3/4] overflow-hidden mb-8 relative rounded-[2px] shadow-sm cursor-pointer" onClick={() => onProductClick(product)}>
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <button
                  onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                  className="absolute bottom-0 left-0 right-0 bg-brand-900 text-white py-5 text-[10px] font-bold uppercase tracking-[0.4em] translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                >
                  Quick Reserve
                </button>
              </div>
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-900 mb-1 group-hover:text-brand-500 transition-colors break-words">{product.name}</h3>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.1em]">{product.category}</p>
                </div>
                <p className="font-serif font-bold text-brand-900 whitespace-nowrap flex-shrink-0">₹{product.price.toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
