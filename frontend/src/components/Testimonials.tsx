import React from 'react';
import { TESTIMONIALS } from '../constants';
import type { Testimonial } from '../../../types';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg">
    <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
    <div className="flex items-center">
      <img className="w-12 h-12 rounded-full mr-4" src={testimonial.avatar} alt={testimonial.author} />
      <div>
        <p className="font-bold text-gray-800">{testimonial.author}</p>
        <p className="text-sm text-gray-500">{testimonial.company}</p>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            We are proud to have earned the trust of businesses across the industry.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
