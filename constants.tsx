
import React from 'react';
import { 
  Calendar, 
  Users, 
  Briefcase, 
  Heart, 
  PartyPopper, 
  MapPin, 
  Truck,
  Sparkles
} from 'lucide-react';
import { ServiceItem, Testimonial, GalleryImage } from './types';

export const BUSINESS_INFO = {
  name: 'Mingle Creative World and Events',
  phone: '054 768 4787',
  address: 'Madina New Road, Anglican Church Road, Madina, Ghana',
  email: 'hello@mingleevents.com',
  hours: 'Opens 8:00 AM (Mon - Sat)',
  rating: 4.7,
  reviewsCount: 14,
  areas: 'Western North Region and nearby areas'
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'planning',
    title: 'Event Planning & Coordination',
    description: 'End-to-end management of your vision, from initial concept to the final toast.',
    icon: 'Calendar'
  },
  {
    id: 'facilitation',
    title: 'Event Facilitation & Support',
    description: 'Professional support and hosting to ensure your event flows naturally and stays on schedule.',
    icon: 'Users'
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    description: 'High-impact product launches, conferences, and seminars designed for business growth.',
    icon: 'Briefcase'
  },
  {
    id: 'weddings',
    title: 'Weddings',
    description: 'Timeless ceremonies and vibrant receptions that tell your unique love story.',
    icon: 'Heart'
  },
  {
    id: 'private',
    title: 'Private Celebrations',
    description: 'Birthdays, anniversaries, and milestones handled with care and creativity.',
    icon: 'PartyPopper'
  },
  {
    id: 'social',
    title: 'Social & Lifestyle Events',
    description: 'Curated experiences that bring communities and families together in style.',
    icon: 'Sparkles'
  },
  {
    id: 'logistics',
    title: 'Logistics & Coordination',
    description: 'Seamless back-end management of vendors, transport, and equipment.',
    icon: 'Truck'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mensah',
    role: 'Corporate Client',
    content: 'Awesome event planning, good client relationship and great services. They handled our product launch perfectly.',
    rating: 5
  },
  {
    id: '2',
    name: 'John Boateng',
    role: 'Groom',
    content: 'Respectful and very creative. They turned our simple ideas into a magical wedding day.',
    rating: 5
  },
  {
    id: '3',
    name: 'Abigail K.',
    role: 'Birthday Celebrant',
    content: 'Thank you for the service… will recommend you to others. The attention to detail was outstanding.',
    rating: 4.5
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', url: 'https://picsum.photos/id/101/800/600', title: 'Grand Ballroom Setup', category: 'Weddings' },
  { id: '2', url: 'https://picsum.photos/id/102/800/600', title: 'Corporate Seminar', category: 'Corporate' },
  { id: '3', url: 'https://picsum.photos/id/103/800/600', title: 'Outdoor Garden Party', category: 'Private' },
  { id: '4', url: 'https://picsum.photos/id/104/800/600', title: 'Product Launch Stage', category: 'Corporate' },
  { id: '5', url: 'https://picsum.photos/id/105/800/600', title: 'Wedding Details', category: 'Weddings' },
  { id: '6', url: 'https://picsum.photos/id/106/800/600', title: 'Evening Soiree', category: 'Social' }
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Calendar': return <Calendar className="w-6 h-6" />;
    case 'Users': return <Users className="w-6 h-6" />;
    case 'Briefcase': return <Briefcase className="w-6 h-6" />;
    case 'Heart': return <Heart className="w-6 h-6" />;
    case 'PartyPopper': return <PartyPopper className="w-6 h-6" />;
    case 'MapPin': return <MapPin className="w-6 h-6" />;
    case 'Truck': return <Truck className="w-6 h-6" />;
    case 'Sparkles': return <Sparkles className="w-6 h-6" />;
    default: return <Calendar className="w-6 h-6" />;
  }
};
