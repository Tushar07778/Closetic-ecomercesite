
import React from 'react';
import { Product, Page } from '../types';

interface HomePageProps {
    products: Product[];
    onNavigate: (page: Page) => void;
    onProductClick: (product: Product) => void;
    currentUser: any;
}

const HomePage: React.FC<HomePageProps> = ({ products, onNavigate, onProductClick, currentUser }) => {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center overflow-hidden group">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/luxury_boutique_interior_1770097853399.png"
                        className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-[8000ms] brightness-75"
                        alt="Luxury Indian Interior"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-900/40 via-transparent to-brand-900/60"></div>
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-white w-full">
                    <div className="max-w-4xl animate-slide-up stagger-1">
                        <span className="text-[10px] font-bold tracking-[0.8em] uppercase text-brand-500 block mb-8">Luxury Wedding Couture • New Delhi</span>
                        <h1 className="text-7xl md:text-9xl font-serif font-medium leading-[0.9] mb-12 transform-gpu">
                            Elegance <br /><span className="italic">Perfected.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl leading-relaxed font-light">
                            Timeless attire for the entire family. Bride to brother, we curate your dream wedding.
                        </p>
                        <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-8">
                            <button
                                onClick={() => onNavigate(Page.SHOP)}
                                className="bg-white text-brand-900 px-14 py-6 font-bold uppercase tracking-[0.4em] text-[11px] shadow-2xl hover:bg-brand-500 hover:text-white transition-all transform hover:-translate-y-1"
                            >
                                Explore Wedding Collections
                            </button>
                            {!currentUser && (
                                <button
                                    onClick={() => onNavigate(Page.AUTH)}
                                    className="bg-transparent border border-white/40 backdrop-blur-md text-white px-14 py-6 font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-white hover:text-brand-900 transition-all transform hover:-translate-y-1"
                                >
                                    Become a Member
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand USPs Bar */}
            <section className="bg-brand-900 py-8">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {[
                            { icon: 'fa-ring', text: '500+ Wedding Ensembles', subtext: 'Complete Family Styling' },
                            { icon: 'fa-users', text: 'Bride to Family', subtext: 'Everyone Styled' },
                            { icon: 'fa-gem', text: 'Bridal Trousseau', subtext: 'Expert Curation' }
                        ].map((usp, idx) => (
                            <div key={idx} className="flex items-center justify-center space-x-4">
                                <i className={`fas ${usp.icon} text-brand-500 text-2xl`}></i>
                                <div className="text-left">
                                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">{usp.text}</p>
                                    <p className="text-brand-500/60 text-[9px] uppercase tracking-wider">{usp.subtext}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="py-32 bg-brand-50">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="text-center mb-20">
                        <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-4">Wedding Collections</span>
                        <h2 className="text-5xl md:text-6xl font-serif text-brand-900 tracking-tight">For Every Family Member</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: 'The Bride',
                                image: '/images/bridal_couture_collection_1770097761412.png',
                                desc: 'Exquisite lehengas, sarees & trousseau for the princess bride',
                                items: 'Bridal Collections'
                            },
                            {
                                title: 'The Groom',
                                image: '/images/contemporary_ethnic_wear_1770097779868.png',
                                desc: 'Regal sherwanis and indo-western for the modern groom',
                                items: 'Groom Collections'
                            }
                        ].map((collection, idx) => (
                            <div
                                key={idx}
                                className="group relative aspect-[4/5] overflow-hidden rounded-[2px] shadow-xl cursor-pointer"
                                onClick={() => onNavigate(Page.SHOP)}
                            >
                                <img
                                    src={collection.image}
                                    alt={collection.title}
                                    className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-brand-500 mb-3 block">{collection.items}</span>
                                    <h3 className="text-3xl md:text-4xl font-serif font-medium mb-4">{collection.title}</h3>
                                    <p className="text-white/70 text-sm mb-6">{collection.desc}</p>
                                    <button className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-white pb-2 hover:text-brand-500 hover:border-brand-500 transition-all">
                                        Explore Collection →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Add Family Collection Banner */}
                    <div className="mt-12 relative aspect-[21/9] overflow-hidden rounded-[2px] shadow-xl cursor-pointer group" onClick={() => onNavigate(Page.SHOP)}>
                        <img
                            src="/images/luxury_boutique_interior_1770097853399.png"
                            alt="Family Collections"
                            className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/80 to-transparent"></div>
                        <div className="absolute inset-0 flex items-center px-16">
                            <div className="max-w-2xl text-white">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-500 mb-3 block">Complete Family Styling</span>
                                <h3 className="text-4xl md:text-5xl font-serif font-medium mb-4">For Parents & Siblings</h3>
                                <p className="text-white/70 text-sm mb-6">Elegant collections for Mother, Father, Sister, and Brother. Everyone looks perfect on your big day.</p>
                                <button className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-white pb-2 hover:text-brand-500 hover:border-brand-500 transition-all">
                                    Explore Family Collections →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Showcase */}
            < section className="py-32 bg-white" >
                <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-24">
                    <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] mb-4 block">Seasonal Selection</span>
                    <h2 className="text-5xl font-serif text-brand-900 tracking-tight mb-6">Iconic Silhouettes</h2>
                    <p className="text-brand-900/60 max-w-2xl mx-auto">
                        Handpicked pieces from our latest collection, each crafted with 200+ hours of artisan dedication
                    </p>
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
                        {products.slice(0, 4).map((p, idx) => (
                            <div
                                key={p.id}
                                className="group cursor-pointer animate-card-reveal"
                                style={{ animationDelay: `${idx * 150}ms` }}
                                onClick={() => onProductClick(p)}
                            >
                                <div className="aspect-[3/4] bg-brand-100 overflow-hidden mb-8 relative rounded-[1px] shadow-sm transform-gpu transition-all duration-700 group-hover:shadow-2xl">
                                    <img src={p.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={p.name} />
                                    <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/10 transition-colors"></div>
                                    {p.isNew && (
                                        <span className="absolute top-6 left-6 bg-brand-900 text-white text-[8px] px-3 py-1 font-bold uppercase tracking-widest">New</span>
                                    )}
                                </div>
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-900 mb-2 line-clamp-1 group-hover:text-brand-500 transition-colors">{p.name}</h3>
                                <p className="font-serif text-brand-500 italic">₹{p.price.toLocaleString('en-IN')}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-16">
                        <button
                            onClick={() => onNavigate(Page.SHOP)}
                            className="bg-brand-900 text-white px-16 py-5 font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-brand-500 transition-all shadow-lg"
                        >
                            View Full Collection
                        </button>
                    </div>
                </div>
            </section >

            {/* Brand Story Teaser */}
            < section className="py-32 bg-brand-50" >
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-6">Our Heritage</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-8 leading-tight">
                                Weaving <span className="italic">India's Soul</span> Into Every Thread
                            </h2>
                            <p className="text-brand-900/70 text-lg leading-relaxed mb-8">
                                Founded in 2018, Closétic was born from a profound love for India's 5,000-year textile legacy. We partner with 400+ master artisans across 12 Indian states, preserving ancestral crafts while creating contemporary luxury.
                            </p>
                            <div className="space-y-6 mb-10">
                                {[
                                    { label: 'Hand-Woven', value: '100%' },
                                    { label: 'Natural Fibers', value: '100%' },
                                    { label: 'Hours per Piece', value: '200+' }
                                ].map((stat, idx) => (
                                    <div key={idx} className="flex items-center justify-between border-b border-brand-100 pb-4">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-900">{stat.label}</span>
                                        <span className="text-2xl font-serif text-brand-500">{stat.value}</span>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => onNavigate(Page.ABOUT)}
                                className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-brand-900 pb-2 hover:text-brand-500 hover:border-brand-500 transition-all"
                            >
                                Discover Our Story →
                            </button>
                        </div>
                        <div className="order-1 lg:order-2 relative">
                            <div className="aspect-[3/4] overflow-hidden rounded-[2px] shadow-2xl">
                                <img
                                    src="/images/artisan_weaving_loom_1770097744960.png"
                                    alt="Artisan craftsmanship"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -left-8 bg-white p-8 shadow-xl border border-brand-100 max-w-xs">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-900 mb-2">Since 2018</p>
                                <p className="text-sm text-brand-900/60 leading-relaxed">Preserving heritage, one thread at a time</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Testimonials */}
            < section className="py-32 bg-white" >
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="text-center mb-20">
                        <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-4">Reviews</span>
                        <h2 className="text-5xl font-serif text-brand-900 tracking-tight">What Our Patrons Say</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                name: 'Priya Mehta',
                                location: 'Mumbai',
                                review: 'The quality is unmatched. Each piece feels like wearing art. Absolutely love my Closétic collection.',
                                rating: 5
                            },
                            {
                                name: 'Arjun Kapoor',
                                location: 'Bangalore',
                                review: 'Finally, Indian luxury that speaks to the modern gentleman. The craftsmanship is extraordinary.',
                                rating: 5
                            },
                            {
                                name: 'Naina Singh',
                                location: 'Delhi',
                                review: 'Wore Closétic for my wedding reception. The compliments haven\'t stopped. Worth every rupee.',
                                rating: 5
                            }
                        ].map((testimonial, idx) => (
                            <div key={idx} className="bg-brand-50 p-10 border border-brand-100 hover:shadow-xl transition-all duration-500">
                                <div className="flex text-brand-500 text-xs space-x-1 mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <i key={i} className="fas fa-star"></i>
                                    ))}
                                </div>
                                <p className="text-brand-900 leading-relaxed mb-8 font-light italic">"{testimonial.review}"</p>
                                <div className="border-t border-brand-100 pt-6">
                                    <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-900">{testimonial.name}</h5>
                                    <p className="text-[9px] text-brand-500 uppercase tracking-widest font-bold mt-1">{testimonial.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Lookbook / Editorial */}
            < section className="relative h-[80vh] flex items-center justify-center overflow-hidden" >
                <img
                    src="/images/luxury_indian_textiles_1770097727859.png"
                    alt="Lookbook"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-900/50"></div>
                <div className="relative z-10 text-center text-white px-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-brand-500 block mb-6">Editorial</span>
                    <h2 className="text-5xl md:text-7xl font-serif font-medium mb-8 italic">The Atelier Edit</h2>
                    <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                        Explore our latest lookbook featuring contemporary interpretations of timeless Indian elegance
                    </p>
                    <button
                        onClick={() => onNavigate(Page.JOURNAL)}
                        className="border-2 border-white text-white px-14 py-5 font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-white hover:text-brand-900 transition-all"
                    >
                        View Lookbook
                    </button>
                </div>
            </section >

            {/* Instagram Feed Showcase */}
            < section className="py-32 bg-brand-50" >
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-4">@closetic_india</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-900 tracking-tight">Join Our Community</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            '/images/insta_bridal_detail_1770098154627.png',
                            '/images/insta_fabric_texture_1770098170351.png',
                            '/images/insta_kurta_display_1770098184778.png',
                            '/images/insta_saree_drape_1770098199795.png',
                            '/images/insta_workspace_artisan_1770098220946.png',
                            '/images/insta_jewelry_closeup_1770098237394.png',
                            '/images/insta_boutique_corner_1770098254313.png',
                            '/images/insta_lehenga_detail_1770098268045.png'
                        ].map((img, idx) => (
                            <div key={idx} className="aspect-square overflow-hidden rounded-[2px] group cursor-pointer shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src={img}
                                    alt={`Instagram ${idx + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Newsletter Signup */}
            < section className="py-32 bg-brand-900" >
                <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
                    <div className="mb-12">
                        <i className="fas fa-envelope text-brand-500 text-4xl mb-8 block"></i>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Join the Closétic Circle</h2>
                        <p className="text-white/70 text-lg">
                            Be the first to discover new collections, artisan stories, and exclusive member benefits.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 bg-transparent border-2 border-white/20 text-white px-8 py-5 text-sm tracking-wider placeholder-white/40 focus:outline-none focus:border-brand-500 transition-all"
                        />
                        <button className="bg-brand-500 text-white px-12 py-5 font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-white hover:text-brand-900 transition-all whitespace-nowrap">
                            Subscribe
                        </button>
                    </div>

                    <p className="text-white/40 text-[9px] uppercase tracking-widest mt-6">
                        We respect your privacy. Unsubscribe anytime.
                    </p>
                </div>
            </section >
        </div >
    );
};

export default HomePage;
