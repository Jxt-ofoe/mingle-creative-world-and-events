
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Weddings', 'Corporate', 'Private', 'Social'];

  const filteredImages = filter === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="pt-24 min-h-screen">
      <div className="bg-brand-dark py-20 text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Event Portfolio</h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            A visual journey through some of our most memorable and creative celebrations.
          </p>
        </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${filter === cat ? 'bg-brand-pink text-white shadow-lg' : 'bg-brand-gray text-gray-500 hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((img) => (
              <div key={img.id} className="group relative overflow-hidden rounded-3xl bg-brand-gray aspect-square cursor-pointer">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <span className="text-brand-pink font-bold text-sm uppercase mb-2">{img.category}</span>
                  <h3 className="text-white text-2xl font-bold">{img.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <p className="text-xl">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-purple text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-gray-200 uppercase tracking-widest text-sm">Events Planned</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5k+</div>
              <div className="text-gray-200 uppercase tracking-widest text-sm">Happy Guests</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-gray-200 uppercase tracking-widest text-sm">Cities Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-gray-200 uppercase tracking-widest text-sm">Passion</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
