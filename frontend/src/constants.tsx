import React from 'react';
import type { NavLink, Feature, Service, HowItWorksStep, Testimonial } from './types';

export const NAV_LINKS: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact Us' },
];

export const FEATURES: Feature[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    title: 'Fast & Reliable',
    description: 'Lightning-fast deliveries you can count on. We pride ourselves on punctuality and efficiency.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M12 6h.01M6 12h.01M18 12h.01M7 7h.01M17 7h.01M7 17h.01M17 17h.01" /></svg>,
    title: 'Competitive Pricing',
    description: 'Top-tier service without the premium price tag. Get transparent and affordable rates.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: '24/7 Service',
    description: 'Our team is ready to serve you around the clock, every day of the week. We never sleep.'
  },
   {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    title: 'Secure Handling',
    description: 'Your packages are handled with the utmost care and security from pickup to delivery.'
  }
];

export const SERVICES: Service[] = [
  {
    image: 'https://picsum.photos/400/300?grayscale&blur=1&random=1',
    title: 'Same Day Delivery',
    description: 'Need it there today? Our flagship service ensures your package reaches its destination before the day is over.'
  },
  {
    image: 'https://picsum.photos/400/300?grayscale&blur=1&random=2',
    title: 'Medical Courier',
    description: 'Specialized, compliant, and temperature-controlled transport for sensitive medical specimens and equipment.'
  },
  {
    image: 'https://picsum.photos/400/300?grayscale&blur=1&random=3',
    title: 'Legal Courier',
    description: 'Confidential and time-sensitive document delivery for law firms, courts, and legal professionals.'
  },
  {
    image: 'https://picsum.photos/400/300?grayscale&blur=1&random=4',
    title: 'Scheduled Routes',
    description: 'Optimize your regular deliveries with our efficient and reliable scheduled routing services.'
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: 'Get a Quote',
    description: 'Provide your pickup and delivery details to receive an instant, competitive quote.'
  },
  {
    step: 2,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1zM3 11h10M16 7h4v8h-4V7z" /></svg>,
    title: 'We Pick Up',
    description: 'A professional courier is dispatched to your location at the scheduled time.'
  },
  {
    step: 3,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: 'We Deliver',
    description: 'Your package is delivered safely and on time, with real-time tracking updates.'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Agape Courier has been a game-changer for our business. Their reliability and speed are unmatched. We trust them with our most critical deliveries.',
    author: 'Sarah Johnson',
    company: 'CEO of Innovate Inc.',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    quote: 'The professionalism and customer service are top-notch. They handle our sensitive legal documents with the care and urgency we require. Highly recommended!',
    author: 'Michael Chen',
    company: 'Paralegal at Sterling Law Group',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    quote: 'We switched to Agape for our scheduled daily deliveries, and the transition was seamless. Their team is always on time and communicative.',
    author: 'Emily Rodriguez',
    company: 'Office Manager, Apex Designs',
    avatar: 'https://i.pravatar.cc/150?img=3'
  }
];

export const AgapeLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="35" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="bold" fill="currentColor">
      Agape
    </text>
    <text x="100" y="35" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="300" fill="currentColor">
      Courier
    </text>
  </svg>
);
