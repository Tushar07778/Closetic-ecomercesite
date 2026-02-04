
import React, { useState, useEffect, useRef } from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, amount: number, isDelta?: boolean) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [isPriceAnimating, setIsPriceAnimating] = useState(false);
  const prevSubtotalRef = useRef<number>(0);

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  useEffect(() => {
    if (subtotal !== prevSubtotalRef.current && prevSubtotalRef.current !== 0) {
      setIsPriceAnimating(true);
      const timer = setTimeout(() => setIsPriceAnimating(false), 400);
      return () => clearTimeout(timer);
    }
    prevSubtotalRef.current = subtotal;
  }, [subtotal]);

  const handleRemove = (id: string) => {
    setRemovingId(id);
    // Allow animation to finish before removal from state
    setTimeout(() => {
      onRemoveItem(id);
      setRemovingId(null);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[3000] flex justify-end">
      <div
        className="absolute inset-0 bg-brand-900/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-up-right">
        <div className="p-6 border-b border-brand-100 flex justify-between items-center bg-brand-50">
          <h2 className="font-serif text-2xl font-bold text-brand-900">Your Reserve</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-brand-900 transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {items.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <i className="fas fa-shopping-bag text-4xl text-brand-100 mb-4"></i>
              <p className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Your reservation is empty</p>
              <button
                onClick={onClose}
                className="mt-6 border-b-2 border-brand-900 font-bold uppercase tracking-widest text-xs hover:text-brand-500 hover:border-brand-500 transition-all text-brand-900"
              >
                Return to Shop
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className={`flex space-x-4 border-b border-brand-100 pb-6 last:border-0 transition-all duration-300 ${removingId === item.id ? 'animate-item-exit opacity-0' : 'animate-fade-in'}`}
              >
                <div className="w-20 h-20 bg-brand-100 flex-shrink-0 rounded-sm overflow-hidden shadow-sm group">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-brand-900 line-clamp-1 pr-4">{item.name}</h3>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-brand-100 hover:text-red-400 transition-colors"
                        title="Remove from reserve"
                      >
                        <i className="fas fa-times text-xs"></i>
                      </button>
                    </div>
                    <p className="text-[8px] text-gray-400 uppercase tracking-widest mt-1">{item.category}</p>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="flex items-center border border-brand-100 rounded bg-brand-50 overflow-hidden shadow-sm">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1, true)}
                        className="px-2 py-1 text-gray-400 hover:text-brand-900 transition-colors active:scale-90"
                        aria-label="Decrease quantity"
                      >
                        <i className="fas fa-minus text-[8px]"></i>
                      </button>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={item.quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          if (!isNaN(val)) {
                            onUpdateQuantity(item.id, val, false);
                          }
                        }}
                        onBlur={(e) => {
                          const val = parseInt(e.target.value);
                          if (isNaN(val) || val < 1) {
                            onUpdateQuantity(item.id, 1, false);
                          }
                        }}
                        className="w-8 text-center text-[10px] font-bold text-brand-900 bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1, true)}
                        className="px-2 py-1 text-gray-400 hover:text-brand-900 transition-colors active:scale-90"
                        aria-label="Increase quantity"
                      >
                        <i className="fas fa-plus text-[8px]"></i>
                      </button>
                    </div>
                    <span className={`font-serif font-bold text-sm text-brand-900 transition-all duration-300 ${isPriceAnimating ? 'text-brand-500 scale-105' : ''}`}>
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-brand-100 bg-brand-50/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Total (Incl. Taxes)</span>
              <span className={`text-xl font-serif font-bold text-brand-900 transition-all duration-500 ${isPriceAnimating ? 'animate-price-pop text-brand-500' : ''}`}>
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-brand-900 text-white py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-500 transition-all shadow-xl active:scale-[0.98] transform overflow-hidden group"
            >
              <span className="relative z-10">Proceed to Checkout</span>
              <div className="absolute inset-0 bg-brand-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
            <p className="text-[9px] text-gray-400 text-center mt-4 tracking-widest uppercase italic">Complimentary luxury delivery across Bharat</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
