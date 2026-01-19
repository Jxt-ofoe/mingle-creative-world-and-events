
import React from 'react';
import { Target, Heart, Award, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Page Header */}
      <div className="bg-brand-gray py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-gray-500 text-xl max-w-2xl mx-auto">
            Dedicated to bringing creativity, organization, and passion to every event in Ghana and beyond.
          </p>
        </div>
      </div>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1470" 
                alt="Creative workshop" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="lg:w-1/2">
              <span className="text-brand-purple font-bold tracking-widest uppercase mb-4 block">Our Philosophy</span>
              <h2 className="font-serif text-4xl font-bold mb-8 leading-tight">Creativity Meets Precise Organization.</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our team takes pride in creativity, respect, and attention to detail—ensuring every event reflects our clients’ vision and runs smoothly from start to finish. We believe that an event is not just a gathering, but a story waiting to be told.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Based in Madina, Ghana, we've built our reputation on strong coordination skills and a client-centered service model that prioritizes your peace of mind.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-pink/10 rounded-xl flex items-center justify-center text-brand-pink shrink-0">
                    <Target />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Vision-Led</h4>
                    <p className="text-sm text-gray-500">We translate your dreams into concrete, stunning event realities.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <Award />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Excellence</h4>
                    <p className="text-sm text-gray-500">Never settling for 'good enough', we strive for 'extraordinary'.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl font-bold mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 bg-white/5 rounded-3xl border border-white/10 hover:border-brand-pink transition-all">
              <ShieldCheck className="mx-auto mb-6 text-brand-pink" size={48} />
              <h3 className="text-2xl font-bold mb-4">Reliability</h3>
              <p className="text-gray-400">When we commit, we deliver. You can trust us to handle every logistical detail with precision.</p>
            </div>
            <div className="p-10 bg-white/5 rounded-3xl border border-white/10 hover:border-brand-purple transition-all">
              <Heart className="mx-auto mb-6 text-brand-purple" size={48} />
              <h3 className="text-2xl font-bold mb-4">Empathy</h3>
              <p className="text-gray-400">We listen deeply to our clients to understand the emotions and goals behind their celebrations.</p>
            </div>
            <div className="p-10 bg-white/5 rounded-3xl border border-white/10 hover:border-brand-pink transition-all">
              <Target className="mx-auto mb-6 text-brand-pink" size={48} />
              <h3 className="text-2xl font-bold mb-4">Innovation</h3>
              <p className="text-gray-400">We constantly seek fresh ideas and creative concepts to make each event unique and memorable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Details Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-brand-gray rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h2 className="font-serif text-4xl font-bold mb-6">Expertise You Can Trust</h2>
              <p className="text-gray-600 text-lg mb-8">
                Serving the Western North Region and nearby areas with pride. Our team is highly organized and detail-oriented, ensuring your event is in safe hands.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                  <div className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center text-white">✓</div>
                  <span className="font-semibold">Professional Facilitation & Support</span>
                </div>
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                  <div className="w-10 h-10 bg-brand-pink rounded-full flex items-center justify-center text-white">✓</div>
                  <span className="font-semibold">Advanced Logistics Coordination</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/3 grid grid-cols-2 gap-4">
               <div className="bg-brand-pink/10 h-32 rounded-3xl flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-brand-pink">14+</span>
                  <span className="text-xs uppercase font-bold tracking-widest text-brand-pink/60">Reviews</span>
               </div>
               <div className="bg-brand-purple/10 h-32 rounded-3xl flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-brand-purple">4.7</span>
                  <span className="text-xs uppercase font-bold tracking-widest text-brand-purple/60">Rating</span>
               </div>
               <div className="bg-brand-dark/10 h-32 rounded-3xl flex flex-col items-center justify-center col-span-2">
                  <span className="text-3xl font-bold text-brand-dark">100%</span>
                  <span className="text-xs uppercase font-bold tracking-widest text-brand-dark/60">Satisfaction</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
