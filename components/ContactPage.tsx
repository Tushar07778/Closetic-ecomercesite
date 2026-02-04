
import React, { useState } from 'react';
import { createInquiry } from '../services/firestoreService';
import { sendContactEmail } from '../services/emailService';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Save to Firestore for admin panel
      await createInquiry({
        name: formData.name,
        email: formData.email,
        message: formData.message
      });

      // Send email notification to admin
      await sendContactEmail({
        to_email: 'tushar24@navgurukul.org',
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        message: formData.message
      });

      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-brand-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          <div className="space-y-16">
            <div>
              <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] mb-4 block">Indian Concierge</span>
              <h1 className="text-5xl md:text-7xl font-serif font-medium text-brand-900 mb-8">Bespoke <br />Hospitality.</h1>
              <p className="text-gray-500 text-lg font-light leading-relaxed max-w-md tracking-wide">
                Experience the heritage of Closétic at our flagship boutiques or book a private bridal consultation with our master stylists.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 border-t border-brand-100 pt-16">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-900 mb-6 underline decoration-brand-500 underline-offset-8">Delhi Flagship</h4>
                <address className="not-italic text-sm text-gray-500 font-light space-y-2 uppercase tracking-widest leading-loose">
                  Shop 42, DLF Emporio<br />
                  Vasant Kunj, New Delhi<br />
                  110070, India
                </address>
              </div>
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-900 mb-6 underline decoration-brand-500 underline-offset-8">Direct Admin Access</h4>
                <div className="text-sm text-gray-500 font-light space-y-2 uppercase tracking-widest leading-loose">
                  Admin: Tushar<br />
                  Phone: +91 98732 58935<br />
                  Email: <a href="mailto:tushar24@navgurukul.org" className="text-brand-500 hover:text-brand-900 transition-colors lowercase">tushar24@navgurukul.org</a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-900">Digital Atelier</h4>
              <div className="flex space-x-8 text-xl text-brand-900">
                <a href="#" className="hover:text-brand-500 transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="hover:text-brand-500 transition-colors"><i className="fab fa-whatsapp"></i></a>
                <a href="#" className="hover:text-brand-500 transition-colors"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 md:p-16 shadow-2xl rounded-[2px] border border-brand-100 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-900 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

            {isSubmitted ? (
              <div className="py-20 text-center animate-fade-in">
                <div className="w-16 h-16 bg-brand-100 text-brand-900 rounded-full flex items-center justify-center mx-auto mb-8">
                  <i className="fas fa-check"></i>
                </div>
                <h3 className="text-2xl font-serif text-brand-900 mb-4 tracking-wide">Dhanyavad (Thank You)</h3>
                <p className="text-gray-400 text-xs uppercase tracking-widest">Our team will reach out to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-900">Name</label>
                  <input required type="text" className="w-full border-b border-brand-100 py-4 focus:border-brand-900 focus:outline-none text-sm font-light transition-all placeholder-gray-300 bg-transparent" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-900">Email Address</label>
                  <input required type="email" className="w-full border-b border-brand-100 py-4 focus:border-brand-900 focus:outline-none text-sm font-light transition-all placeholder-gray-300 bg-transparent" placeholder="tushar24@navgurukul.org" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-900">Phone (Optional)</label>
                  <input type="tel" className="w-full border-b border-brand-100 py-4 focus:border-brand-900 focus:outline-none text-sm font-light transition-all placeholder-gray-300 bg-transparent" placeholder="+91 98765 43210" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-900">How can we assist?</label>
                  <textarea required rows={4} className="w-full border-b border-brand-100 py-4 focus:border-brand-900 focus:outline-none text-sm font-light transition-all placeholder-gray-300 bg-transparent resize-none" placeholder="Bridal, Bespoke, or General Inquiry..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-brand-900 text-white py-6 font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-brand-500 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Sending...
                    </>
                  ) : (
                    'Send Inquiry'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <section className="mt-32 h-[500px] w-full bg-brand-100 relative grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2000&q=80" className="w-full h-full object-cover" alt="Delhi Luxury District" />
        <div className="absolute inset-0 bg-brand-900/10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-4 shadow-2xl border border-brand-100">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">DLF Emporio, New Delhi</span>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
