
import React from 'react';
import { testimonials } from '../data/testimonials';
import { Card, CardContent } from "@/components/ui/card";
import { QuoteIcon } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-ortho-blue-light to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Ce que disent nos clients</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-8 relative">
                <QuoteIcon className="absolute top-6 right-6 text-ortho-blue-light opacity-20" size={40} />
                <p className="text-ortho-gray mb-6 italic relative z-10">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-ortho-blue-light rounded-full flex items-center justify-center text-ortho-blue font-medium">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-ortho-gray-dark">{testimonial.name}</h4>
                    <p className="text-sm text-ortho-gray">
                      {testimonial.position}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
