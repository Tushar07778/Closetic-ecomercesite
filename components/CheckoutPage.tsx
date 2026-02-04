import React, { useState } from 'react';
import { CartItem } from '../types';
import { createOrder } from '../services/firestoreService';

interface CheckoutPageProps {
    cartItems: CartItem[];
    onOrderComplete: () => void;
    onNavigateBack: () => void;
    currentUser: any;
}

type PaymentMethod = 'cod' | 'upi';

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cartItems, onOrderComplete, onNavigateBack, currentUser }) => {
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
    const [formData, setFormData] = useState({
        name: currentUser?.displayName || '',
        email: currentUser?.email || '',
        phone: '',
        address: '',
        city: '',
        pincode: '',
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderId, setOrderId] = useState('');
    const [upiConfirmed, setUpiConfirmed] = useState(false);

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 5000 ? 0 : 199;
    const total = subtotal + shipping;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        return formData.name && formData.email && formData.phone && formData.address && formData.city && formData.pincode;
    };

    const handlePlaceOrder = async () => {
        if (!validateForm()) {
            alert('Please fill all required fields');
            return;
        }

        if (paymentMethod === 'upi' && !upiConfirmed) {
            alert('Please confirm that you have made the UPI payment');
            return;
        }

        setIsProcessing(true);

        try {
            const orderData = {
                customerId: currentUser?.uid || 'guest',
                customerName: formData.name,
                customerEmail: formData.email,
                customerPhone: formData.phone,
                items: cartItems.map(item => ({
                    productId: item.id,
                    productName: item.name,
                    quantity: item.quantity,
                    price: item.price,
                })),
                total,
                status: 'pending' as const,
                shippingAddress: `${formData.address}, ${formData.city} - ${formData.pincode}`,
                paymentMethod,
                paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
            };

            const newOrderId = await createOrder(orderData);

            if (newOrderId) {
                setOrderId(newOrderId);
                setOrderPlaced(true);
                onOrderComplete();
            }
        } catch (error) {
            console.error('Order error:', error);
            alert('Error placing order. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen bg-brand-50 pt-32 pb-20 px-6">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                        <i className="fas fa-check text-4xl text-green-600"></i>
                    </div>
                    <h1 className="text-4xl font-serif text-brand-900 mb-4">Order Confirmed!</h1>
                    <p className="text-gray-600 mb-2">Thank you for shopping with Closétic</p>
                    <p className="text-sm text-brand-500 font-bold uppercase tracking-widest mb-8">Order ID: {orderId}</p>

                    <div className="bg-white p-8 shadow-sm mb-8">
                        <h3 className="font-bold text-brand-900 mb-4">Order Summary</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <p><span className="font-medium">Payment:</span> {paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI (Paid)'}</p>
                            <p><span className="font-medium">Total:</span> ₹{total.toLocaleString()}</p>
                            <p><span className="font-medium">Delivery:</span> {formData.address}, {formData.city}</p>
                        </div>
                    </div>

                    <button
                        onClick={onNavigateBack}
                        className="bg-brand-900 text-white px-12 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-800 transition-all"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-brand-50 pt-32 pb-20">
            <div className="max-w-6xl mx-auto px-6">
                <button
                    onClick={onNavigateBack}
                    className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-brand-900 hover:text-brand-500 transition-colors mb-8"
                >
                    <i className="fas fa-arrow-left"></i>
                    <span>Back to Cart</span>
                </button>

                <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-12">Checkout</h1>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left - Form */}
                    <div className="space-y-8">
                        {/* Contact Info */}
                        <div className="bg-white p-8 shadow-sm">
                            <h2 className="text-lg font-bold text-brand-900 mb-6 uppercase tracking-widest">Contact Information</h2>
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name *"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-brand-200 focus:border-brand-500 focus:outline-none transition-colors"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email *"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-brand-200 focus:border-brand-500 focus:outline-none transition-colors"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number *"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-brand-200 focus:border-brand-500 focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="bg-white p-8 shadow-sm">
                            <h2 className="text-lg font-bold text-brand-900 mb-6 uppercase tracking-widest">Shipping Address</h2>
                            <div className="space-y-4">
                                <textarea
                                    name="address"
                                    placeholder="Full Address *"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    rows={3}
                                    className="w-full px-4 py-3 border border-brand-200 focus:border-brand-500 focus:outline-none transition-colors resize-none"
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City *"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-brand-200 focus:border-brand-500 focus:outline-none transition-colors"
                                    />
                                    <input
                                        type="text"
                                        name="pincode"
                                        placeholder="Pincode *"
                                        value={formData.pincode}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-brand-200 focus:border-brand-500 focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white p-8 shadow-sm">
                            <h2 className="text-lg font-bold text-brand-900 mb-6 uppercase tracking-widest">Payment Method</h2>
                            <div className="space-y-4">
                                {/* UPI Option */}
                                <label
                                    className={`flex items-center p-4 border-2 cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-brand-500 bg-brand-50' : 'border-brand-200 hover:border-brand-300'}`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="upi"
                                        checked={paymentMethod === 'upi'}
                                        onChange={() => setPaymentMethod('upi')}
                                        className="sr-only"
                                    />
                                    <div className="w-5 h-5 rounded-full border-2 border-current mr-4 flex items-center justify-center">
                                        {paymentMethod === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-brand-500"></div>}
                                    </div>
                                    <div className="flex-1">
                                        <span className="font-bold text-brand-900">UPI Payment</span>
                                        <p className="text-xs text-gray-500 mt-1">PhonePe, Google Pay, Paytm, BHIM</p>
                                    </div>
                                    <img src="/images/payment-qr.png" alt="UPI" className="w-10 h-10 object-contain" />
                                </label>

                                {/* COD Option */}
                                <label
                                    className={`flex items-center p-4 border-2 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-brand-500 bg-brand-50' : 'border-brand-200 hover:border-brand-300'}`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={() => setPaymentMethod('cod')}
                                        className="sr-only"
                                    />
                                    <div className="w-5 h-5 rounded-full border-2 border-current mr-4 flex items-center justify-center">
                                        {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-brand-500"></div>}
                                    </div>
                                    <div className="flex-1">
                                        <span className="font-bold text-brand-900">Cash on Delivery</span>
                                        <p className="text-xs text-gray-500 mt-1">Pay when you receive your order</p>
                                    </div>
                                    <i className="fas fa-money-bill-wave text-2xl text-green-600"></i>
                                </label>
                            </div>

                            {/* UPI QR Section */}
                            {paymentMethod === 'upi' && (
                                <div className="mt-6 p-6 bg-gradient-to-br from-purple-900 to-purple-700 text-white text-center rounded-lg">
                                    <p className="text-sm font-bold uppercase tracking-widest mb-4">Scan & Pay ₹{total.toLocaleString()}</p>
                                    <div className="bg-white p-4 rounded-lg inline-block mb-4">
                                        <img src="/images/payment-qr.png" alt="PhonePe QR" className="w-48 h-48 object-contain" />
                                    </div>
                                    <p className="text-xs opacity-80 mb-4">Scan with any UPI app - PhonePe, GPay, Paytm</p>

                                    <label className="flex items-center justify-center space-x-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={upiConfirmed}
                                            onChange={(e) => setUpiConfirmed(e.target.checked)}
                                            className="w-5 h-5 rounded border-white"
                                        />
                                        <span className="text-sm">I have completed the payment</span>
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right - Order Summary */}
                    <div>
                        <div className="bg-white p-8 shadow-sm sticky top-32">
                            <h2 className="text-lg font-bold text-brand-900 mb-6 uppercase tracking-widest">Order Summary</h2>

                            {/* Items */}
                            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                                {cartItems.map(item => (
                                    <div key={item.id + item.selectedSize} className="flex items-center space-x-4">
                                        <img src={item.image} alt={item.name} className="w-16 h-20 object-cover" />
                                        <div className="flex-1">
                                            <p className="font-medium text-brand-900 text-sm">{item.name}</p>
                                            <p className="text-xs text-gray-500">Size: {item.selectedSize} × {item.quantity}</p>
                                        </div>
                                        <p className="font-bold text-brand-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-brand-100 pt-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="text-brand-900">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="text-brand-900">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                                </div>
                                {shipping > 0 && (
                                    <p className="text-xs text-brand-500">Free shipping on orders above ₹5,000</p>
                                )}
                                <div className="flex justify-between text-lg font-bold pt-4 border-t border-brand-100">
                                    <span className="text-brand-900">Total</span>
                                    <span className="text-brand-900">₹{total.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={isProcessing || !validateForm() || (paymentMethod === 'upi' && !upiConfirmed)}
                                className={`w-full mt-8 py-4 text-sm font-bold uppercase tracking-widest transition-all ${isProcessing || !validateForm() || (paymentMethod === 'upi' && !upiConfirmed)
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-brand-900 text-white hover:bg-brand-800'
                                    }`}
                            >
                                {isProcessing ? (
                                    <span className="flex items-center justify-center space-x-2">
                                        <i className="fas fa-spinner fa-spin"></i>
                                        <span>Processing...</span>
                                    </span>
                                ) : (
                                    paymentMethod === 'cod' ? 'Place Order (COD)' : 'Confirm Order'
                                )}
                            </button>

                            <p className="text-xs text-center text-gray-500 mt-4">
                                <i className="fas fa-lock mr-1"></i> Secure checkout
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
