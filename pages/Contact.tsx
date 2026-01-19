
import React, { useState } from 'react';
import { Phone, MapPin, Clock, Mail, Send, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    type: 'Wedding',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formState);
    setSubmitted(true);
    // Simulate API call reset
    setTimeout(() => {
      setSubmitted(false);
      setFormState({
        name: '',
        phone: '',
        type: 'Wedding',
        date: '',
        message: ''
      });
    }, 5000);
  };

  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-brand-pink py-20 text-white text-center">
        <div className="container mx-auto px-6">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Let's Plan Something Amazing</h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            Ready to bring your vision to life? Fill out the form below and we'll be in touch.
          </p>
        </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Info */}
            <div className="lg:w-1/3">
              <h2 className="font-serif text-3xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Our Address</h4>
                    <p className="text-gray-600">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-pink/10 rounded-xl flex items-center justify-center text-brand-pink shrink-0">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Phone Number</h4>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gray-600 hover:text-brand-pink transition-colors">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <Clock />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Business Hours</h4>
                    <p className="text-gray-600">{BUSINESS_INFO.hours}</p>
                    <p className="text-brand-pink text-sm font-bold">Currently Closed</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-pink/10 rounded-xl flex items-center justify-center text-brand-pink shrink-0">
                    <Mail />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email Us</h4>
                    <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-600 hover:text-brand-pink transition-colors">
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Embed Placeholder */}
              <div className="mt-12 rounded-3xl overflow-hidden shadow-xl h-64 bg-gray-200 relative group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15881.02641775704!2d-0.16520775!3d5.6766467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9c8e82d1f47b%3A0x673c09f19662f275!2sMadina%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1710188424268!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-brand-purple/5 border border-gray-100">
                {submitted ? (
                  <div className="py-20 text-center animate-fade-in">
                    <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle size={48} />
                    </div>
                    <h3 className="text-3xl font-serif font-bold mb-4">Message Received!</h3>
                    <p className="text-gray-500 text-lg">
                      Thank you for reaching out. One of our creative experts will contact you shortly to discuss your amazing event.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({...formState, name: e.target.value})}
                          placeholder="Your Name"
                          className="w-full bg-brand-gray border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-purple transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Phone Number</label>
                        <input 
                          type="tel" 
                          required
                          value={formState.phone}
                          onChange={(e) => setFormState({...formState, phone: e.target.value})}
                          placeholder="054 XXX XXXX"
                          className="w-full bg-brand-gray border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-purple transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Event Type</label>
                        <select 
                          value={formState.type}
                          onChange={(e) => setFormState({...formState, type: e.target.value})}
                          className="w-full bg-brand-gray border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-purple transition-all appearance-none"
                        >
                          <option>Wedding</option>
                          <option>Corporate Event</option>
                          <option>Private Party</option>
                          <option>Social Event</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Event Date</label>
                        <input 
                          type="date" 
                          value={formState.date}
                          onChange={(e) => setFormState({...formState, date: e.target.value})}
                          className="w-full bg-brand-gray border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-purple transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Message / Vision</label>
                      <textarea 
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                        placeholder="Tell us about your dream event..."
                        className="w-full bg-brand-gray border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-purple transition-all resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-brand-purple text-white py-5 rounded-2xl font-bold text-xl hover:bg-brand-pink transition-all flex items-center justify-center gap-3 shadow-xl"
                    >
                      Send Inquiry <Send size={24} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
