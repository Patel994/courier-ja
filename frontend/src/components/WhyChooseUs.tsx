import React from 'react';
import { FEATURES } from '../constants';
import type { Feature } from '../../../types';

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center transform transition duration-500 hover:scale-105 hover:shadow-2xl">
    <div className="flex justify-center items-center mb-6">
      {feature.icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
    <p className="text-gray-600">{feature.description}</p>
  </div>
);

const WhyChooseUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Why Choose Agape?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            We're more than just a delivery service. We are your reliable partner.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
