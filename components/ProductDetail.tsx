
import React, { useState } from 'react';
import { Product, Review } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  // Generate mock secondary images if they don't exist
  const galleryImages = product.images || [
    product.image,
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop'
  ];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'CARE' | 'SHIPPING'>('DETAILS');

  // Mock luxury reviews
  const mockReviews: Review[] = [
    { id: '1', user: 'Ananya S.', rating: 5, comment: 'The hand-feel of this fabric is unlike anything else. Truly a heritage piece.', date: 'Oct 12, 2024' },
    { id: '2', user: 'Vikram R.', rating: 4, comment: 'Exquisite tailoring. The delivery was seamless and the packaging was pure luxury.', date: 'Sep 28, 2024' },
    { id: '3', user: 'Saira K.', rating: 5, comment: 'Closétic has truly captured the modern Indian soul. Perfect for the upcoming gala.', date: 'Sep 15, 2024' }
  ];

  return (
    <div className="bg-brand-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12">
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack} 
          className="flex items-center space-x-3 text-brand-900 mb-12 group transition-all"
        >
          <div className="w-8 h-8 rounded-full border border-brand-100 flex items-center justify-center group-hover:bg-brand-900 group-hover:text-white transition-all">
            <i className="fas fa-chevron-left text-[8px]"></i>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Back to Collections</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          {/* Left: Image Carousel */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-6">
            <div className="flex-1 aspect-[3/4] overflow-hidden rounded-[2px] shadow-sm bg-white relative">
              <img 
                src={galleryImages[activeImageIdx]} 
                alt={product.name} 
                className="w-full h-full object-cover animate-fade-in transition-transform duration-700" 
              />
              <div className="absolute top-6 left-6">
                {product.isNew && (
                  <span className="bg-brand-900 text-white text-[8px] px-3 py-1 font-bold uppercase tracking-widest">Atelier New</span>
                )}
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
              {galleryImages.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-20 md:w-24 aspect-[3/4] flex-shrink-0 border-2 transition-all duration-300 ${activeImageIdx === idx ? 'border-brand-500 opacity-100' : 'border-transparent opacity-40 hover:opacity-70'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`View ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Content */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="mb-10">
              <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] mb-4 block">{product.category}</span>
              <h1 className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-6 leading-tight">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-8">
                <p className="text-3xl font-serif text-brand-900 tracking-tight">₹{product.price.toLocaleString('en-IN')}</p>
                <div className="h-4 w-px bg-brand-100"></div>
                <div className="flex text-brand-500 text-[10px] space-x-1">
                  {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
                  <span className="text-gray-400 ml-2 font-bold uppercase tracking-widest">(3 Guest Reviews)</span>
                </div>
              </div>
              <p className="text-gray-500 text-base font-light leading-relaxed tracking-wide">
                {product.description}
              </p>
            </div>

            {/* Selection Toggles (Visual only for now) */}
            <div className="mb-10 space-y-6">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-900 mb-4">Atelier Size</h4>
                <div className="flex flex-wrap gap-3">
                  {['S', 'M', 'L', 'XL', 'Bespoke'].map(size => (
                    <button key={size} className="min-w-[50px] border border-brand-100 py-2 px-3 text-[10px] font-bold uppercase tracking-widest hover:border-brand-900 transition-colors">
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => onAddToCart(product)}
              className="group relative w-full bg-brand-900 text-white py-6 overflow-hidden font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-brand-500 transition-all shadow-xl"
            >
              <span className="relative z-10">Reserve This Piece</span>
              <div className="absolute inset-0 bg-brand-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>

            {/* Tabs Section */}
            <div className="mt-16 border-t border-brand-100">
              <div className="flex space-x-8 border-b border-brand-100">
                {['DETAILS', 'CARE', 'SHIPPING'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`py-4 text-[9px] font-bold tracking-[0.3em] uppercase transition-all ${activeTab === tab ? 'text-brand-900 border-b-2 border-brand-500' : 'text-gray-300'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="py-8 animate-fade-in">
                {activeTab === 'DETAILS' && (
                  <p className="text-xs text-gray-500 leading-loose uppercase tracking-[0.1em] font-light italic">
                    {product.composition || "A masterfully crafted piece using 100% sustainably sourced Indian fibers. Features hand-finished seams and custom-molded closures."}
                  </p>
                )}
                {activeTab === 'CARE' && (
                  <p className="text-xs text-gray-500 leading-loose uppercase tracking-[0.1em] font-light italic">
                    Dry clean by heritage specialists only. Store in provided Closétic muslin dust bags to preserve fabric soul.
                  </p>
                )}
                {activeTab === 'SHIPPING' && (
                  <p className="text-xs text-gray-500 leading-loose uppercase tracking-[0.1em] font-light italic">
                    Complimentary white-glove delivery across Bharat. International shipping via express concierge within 7-10 days.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="pt-24 border-t border-brand-100">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-md">
              <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] mb-4 block">Circle Feedback</span>
              <h2 className="text-4xl font-serif text-brand-900 tracking-tight">Guest Impressions</h2>
            </div>
            <button className="text-[10px] font-bold uppercase tracking-[0.3em] border-b-2 border-brand-900 pb-2 hover:text-brand-500 hover:border-brand-500 transition-all">
              Write an Impression
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {mockReviews.map((rev) => (
              <div key={rev.id} className="bg-white p-10 border border-brand-100 hover:shadow-xl transition-all duration-500">
                <div className="flex text-brand-500 text-[8px] space-x-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
                </div>
                <p className="text-sm font-serif text-brand-900 leading-relaxed mb-8 italic">"{rev.comment}"</p>
                <div className="flex items-center justify-between border-t border-brand-50/50 pt-6">
                  <div>
                    <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-900">{rev.user}</h5>
                    <p className="text-[8px] text-gray-400 uppercase tracking-widest mt-1">Verified Member</p>
                  </div>
                  <span className="text-[8px] text-gray-300 font-bold uppercase tracking-widest">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
