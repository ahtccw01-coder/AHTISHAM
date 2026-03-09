import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-display uppercase tracking-tight mb-8">Our Story</h1>
        <div className="aspect-video bg-gray-100 mb-12 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/about1/1200/800" 
            alt="About UrbanThread" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="space-y-6 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto text-left">
          <p>
            UrbanThread was born out of a simple idea: premium streetwear shouldn't come with a luxury price tag. We believe in creating high-quality, everyday essentials that empower you to wear your confidence.
          </p>
          <p>
            Our design philosophy is rooted in minimalism and functionality. We source the finest heavyweight cottons, perfect our oversized fits, and focus on the details that matter. No loud logos, no fast fashion trends—just timeless pieces built for the streets.
          </p>
          <p>
            Every drop is limited. Every piece is intentional. Welcome to the club.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
