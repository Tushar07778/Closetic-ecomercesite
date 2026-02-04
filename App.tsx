import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import AIChat from './components/AIChat';
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import ProductDetail from './components/ProductDetail';
import JournalPage from './components/JournalPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import AuthPage from './components/AuthPage';
import DashboardPage from './components/DashboardPage';
import AdminPanel from './components/admin/AdminPanel';
import CheckoutPage from './components/CheckoutPage';
import Footer from './components/Footer';
import { loginWithGoogle, logout, subscribeToAuthChanges } from './services/firebase';
import { saveUser, updateUserLastLogin } from './services/userService';
import { Product, CartItem, User, Page, AuthTab } from './types';
import { PRODUCTS } from './data/products';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [weather, setWeather] = useState<string>('');

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (user: any | null) => {
      if (user) {
        const [firstName, ...lastNameParts] = (user.displayName || 'Closétic Guest').split(' ');
        setCurrentUser({
          uid: user.uid,
          firstName,
          lastName: lastNameParts.join(' '),
          email: user.email || '',
          photoURL: user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${firstName}`
        });

        // Save user to Firestore for admin panel
        await saveUser({
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'Closétic Guest',
          photoURL: user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${firstName}`
        });

        // Update last login
        await updateUserLastLogin(user.uid);

        // Navigation trigger: If we are on the Auth page and log in, go to Dashboard
        if (window.location.hash === '#auth' || currentPage === Page.AUTH) {
          setCurrentPage(Page.DASHBOARD);
        }
      } else {
        setCurrentUser(null);
      }
    });
    return () => unsubscribe();
  }, [currentPage]);

  useEffect(() => {
    // Use local wedding collection products
    setIsLoading(true);
    setProducts(PRODUCTS);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
          const weatherData = await res.json();
          setWeather(`It's ${weatherData.current_weather.temperature}°C in your city.`);
        } catch (e) { }
      }, () => {
        console.log("Geolocation access denied.");
      });
    }
  }, []);

  useEffect(() => {
    const savedCart = localStorage.getItem('closetic_cart');
    if (savedCart) setCartItems(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('closetic_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleGoogleLogin = async () => {
    try {
      const user = await loginWithGoogle();
      if (user) {
        const [firstName, ...lastNameParts] = (user.displayName || 'Closétic Guest').split(' ');
        setCurrentUser({
          uid: user.uid,
          firstName,
          lastName: lastNameParts.join(' '),
          email: user.email || '',
          photoURL: user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${firstName}`
        });
        setCurrentPage(Page.DASHBOARD);
      }
    } catch (error) {
      console.error("Auth failed:", error);
    }
  };

  const handleLogout = async () => {
    await logout();
    setCurrentUser(null);
    setCurrentPage(Page.HOME);
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage(Page.PRODUCT_DETAIL);
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, amount: number, isDelta: boolean = true) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = isDelta ? item.quantity + amount : amount;
        // Ensure quantity is at least 1 and is a valid integer
        const validatedQty = Math.max(1, Math.floor(newQty));
        return { ...item, quantity: isNaN(validatedQty) ? 1 : validatedQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const renderPage = () => {
    if (isLoading) {
      return (
        <div className="min-h-screen bg-brand-50 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-6 text-overflow-fix">
            <div className="w-16 h-16 border-4 border-brand-100 border-t-brand-900 rounded-full animate-spin"></div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-900 animate-pulse">Entering the Atelier...</p>
          </div>
        </div>
      );
    }

    switch (currentPage) {
      case Page.HOME:
        return <HomePage products={products} onNavigate={handleNavigate} onProductClick={navigateToProduct} currentUser={currentUser} />;
      case Page.SHOP:
        return <ShopPage products={products} onProductClick={navigateToProduct} onAddToCart={addToCart} />;
      case Page.PRODUCT_DETAIL:
        return selectedProduct ? <ProductDetail product={selectedProduct} onAddToCart={addToCart} onBack={() => handleNavigate(Page.SHOP)} /> : null;
      case Page.JOURNAL:
        return <JournalPage />;
      case Page.ABOUT:
        return <AboutPage />;
      case Page.CONTACT:
        return <ContactPage />;
      case Page.AUTH:
        return <AuthPage onLogin={handleGoogleLogin} />;
      case Page.DASHBOARD:
        return currentUser ? <DashboardPage user={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} /> : <AuthPage onLogin={handleGoogleLogin} />;
      case Page.ADMIN:
        return currentUser ? (
          <AdminPanel
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            userName={currentUser.firstName}
            userEmail={currentUser.email}
          />
        ) : <AuthPage onLogin={handleGoogleLogin} />;
      case Page.CHECKOUT:
        return (
          <CheckoutPage
            cartItems={cartItems}
            onOrderComplete={() => setCartItems([])}
            onNavigateBack={() => handleNavigate(Page.SHOP)}
            currentUser={currentUser}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden bg-brand-50">
      {currentPage !== Page.ADMIN && (
        <Navbar
          onNavigate={handleNavigate}
          onOpenAuth={() => handleNavigate(Page.AUTH)}
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
          isLoggedIn={!!currentUser}
          userName={currentUser?.firstName}
          userPhoto={currentUser?.photoURL}
          onLogout={handleLogout}
          currentPage={currentPage}
        />
      )}

      <main className="flex-grow relative z-0 isolate">{renderPage()}</main>

      {currentPage !== Page.ADMIN && <Footer onNavigate={handleNavigate} />}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          handleNavigate(Page.CHECKOUT);
        }}
      />
      <AIChat products={products} weatherContext={weather} />
    </div>
  );
};

export default App;
