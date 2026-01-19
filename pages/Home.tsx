
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Star, ArrowRight, Play } from 'lucide-react';
import { SERVICES, TESTIMONIALS, BUSINESS_INFO, getIcon } from '../constants';
import { EventIdeaGenerator } from '../components/EventIdeaGenerator';

export const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2069" 
            alt="Event decor" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white mb-6">
              <Star className="text-yellow-400 fill-current" size={16} />
              <span className="text-sm font-semibold">{BUSINESS_INFO.rating} Rating (14 Reviews)</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl text-white font-bold leading-tight mb-6">
              Creative Events. <br />
              <span className="text-brand-pink italic">Seamless</span> Experiences.
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-xl leading-relaxed">
              We plan, coordinate, and support events that leave lasting impressions. Experience the art of celebration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-brand-pink text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-purple transition-all flex items-center justify-center gap-2 group shadow-lg shadow-brand-pink/20">
                Book a Consultation <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-white text-brand-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute bottom-10 right-10 hidden lg:block animate-pulse">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-brand-pink rounded-full" />
              <span className="text-sm font-semibold uppercase tracking-wider">Upcoming Events</span>
            </div>
            <p className="text-lg font-serif">Luxury Wedding Expo 2024</p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1470" alt="About us" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-purple/10 rounded-full -z-10 blur-3xl" />
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-pink/10 rounded-full -z-10 blur-3xl" />
            </div>
            <div className="lg:w-1/2">
              <span className="text-brand-purple font-bold tracking-widest uppercase mb-4 block">Our Story</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Crafting Memories Since Inception in Madina.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Mingle Creative World and Events co-manages events by assisting with planning, facilitation, and support for all types of special occasions. 
                Our highly organized and detail-oriented team coordinates every moving part to ensure events run smoothly and successfully.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-pink shrink-0" />
                  <span className="font-semibold">Professional Team</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-pink shrink-0" />
                  <span className="font-semibold">Creative Concepts</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-pink shrink-0" />
                  <span className="font-semibold">Detail Oriented</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-pink shrink-0" />
                  <span className="font-semibold">Client Centered</span>
                </div>
              </div>
              <Link to="/about" className="text-brand-purple font-bold flex items-center gap-2 group">
                Learn more about our approach <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-brand-gray overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-pink font-bold tracking-widest uppercase mb-4 block">What We Do</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Exceptional Services for Every Occasion</h2>
            <p className="text-gray-500 text-lg">From intimate gatherings to large-scale corporate events, we bring your vision to life.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group hover:-translate-y-2">
                <div className="w-14 h-14 bg-brand-purple/10 rounded-2xl flex items-center justify-center text-brand-purple mb-6 group-hover:bg-brand-purple group-hover:text-white transition-colors">
                  {getIcon(service.icon)}
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-6">{service.description}</p>
                <Link to={`/services#${service.id}`} className="inline-flex items-center gap-2 text-brand-pink font-semibold group/link">
                  View details <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="bg-brand-dark text-white px-10 py-4 rounded-full font-bold hover:bg-brand-purple transition-all">
              See All Services
            </Link>
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6">
          <EventIdeaGenerator />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/3">
              <span className="text-brand-pink font-bold tracking-widest uppercase mb-4 block">Testimonials</span>
              <h2 className="font-serif text-4xl font-bold mb-8">What Our Clients Say About Us</h2>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex">
                  {[1,2,3,4,5].map(i => <Star key={i} size={24} className="text-yellow-400 fill-current" />)}
                </div>
                <span className="text-2xl font-bold">{BUSINESS_INFO.rating}/5</span>
              </div>
              <p className="text-gray-400 text-lg italic">
                "Our team takes pride in creativity, respect, and attention to detail—ensuring every event reflects our clients’ vision."
              </p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-brand-pink/50 transition-colors">
                  <p className="text-gray-300 text-lg mb-8 italic">"{t.content}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-purple rounded-full flex items-center justify-center font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <p className="text-brand-pink text-sm">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-pink relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Ready to Plan Something Amazing?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
            Join hundreds of satisfied clients and let's create a memory that lasts a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-brand-pink px-10 py-5 rounded-full font-bold text-xl hover:bg-brand-purple hover:text-white transition-all shadow-2xl">
              Book Your Free Consultation
            </Link>
            <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-brand-purple text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-brand-purple transition-all shadow-2xl">
              Talk to an Expert
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
