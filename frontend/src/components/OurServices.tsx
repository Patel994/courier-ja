import React from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../../../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden group transform transition duration-500 hover:-translate-y-2">
    <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
      <p className="text-gray-600 mb-4">{service.description}</p>
      <a href="#quote" className="font-semibold text-brand-blue hover:text-brand-blue-dark transition duration-300">
        Learn More &rarr;
      </a>
    </div>
  </div>
);

const OurServices: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Tailored delivery solutions to meet your unique needs.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
