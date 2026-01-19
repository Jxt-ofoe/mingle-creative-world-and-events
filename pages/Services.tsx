
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES, getIcon } from '../constants';

export const Services: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-brand-purple py-20 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-gray-200 text-xl max-w-2xl mx-auto">
            Comprehensive event solutions tailored to your unique needs and aspirations.
          </p>
        </div>
      </div>

      {/* Main Services List */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-24">
            {SERVICES.map((service, idx) => (
              <div 
                key={service.id} 
                id={service.id}
                className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 scroll-mt-32`}
              >
                <div className="lg:w-1/2">
                  <div className="relative">
                    <img 
                      src={`https://picsum.photos/id/${100 + idx}/800/500`} 
                      alt={service.title} 
                      className="rounded-3xl shadow-xl w-full object-cover h-[400px]"
                    />
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-pink rounded-2xl flex items-center justify-center text-white shadow-xl">
                      {getIcon(service.icon)}
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <span className="text-brand-pink font-bold uppercase tracking-widest mb-4 block">Service 0{idx + 1}</span>
                  <h2 className="font-serif text-4xl font-bold mb-6">{service.title}</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    {service.description} We bring a high level of organization and attention to detail to ensure every aspect of this service is delivered flawlessly. Our team works closely with you to understand your specific requirements and vision.
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    <li className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-brand-purple rounded-full" />
                      Concept Development
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-brand-purple rounded-full" />
                      Vendor Management
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-brand-purple rounded-full" />
                      On-site Supervision
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-brand-purple rounded-full" />
                      Post-event Feedback
                    </li>
                  </ul>
                  <Link to="/contact" className="inline-flex items-center gap-3 bg-brand-purple text-white px-8 py-4 rounded-full font-bold hover:bg-brand-pink transition-all group">
                    Inquire About This Service <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold mb-6">Why Partner With Mingle Creative?</h2>
            <p className="text-gray-500 text-lg">We differentiate ourselves through our commitment to excellence and creative thinking.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <div className="w-14 h-14 bg-brand-pink/10 rounded-2xl flex items-center justify-center text-brand-pink mb-6">
                <ArrowRight className="rotate-[-45deg]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Organized Team</h3>
              <p className="text-gray-500">Highly detail-oriented professionals coordinating every moving part of your event.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <div className="w-14 h-14 bg-brand-purple/10 rounded-2xl flex items-center justify-center text-brand-purple mb-6">
                <ArrowRight className="rotate-[-45deg]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Client Relations</h3>
              <p className="text-gray-500">We prioritize respect and open communication to build strong, lasting relationships.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <div className="w-14 h-14 bg-brand-pink/10 rounded-2xl flex items-center justify-center text-brand-pink mb-6">
                <ArrowRight className="rotate-[-45deg]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Reliable Delivery</h3>
              <p className="text-gray-500">Consistent service delivery you can count on, time after time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
