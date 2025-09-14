import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, CheckCircle } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  position: string;
  company: string;
  imageUrl?: string;
  rating: number;
  verified: boolean;
  results?: Array<{icon: React.ElementType; value: string; description: string}>;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "The implementation of this AI solution has fundamentally transformed our decision-making process. The precision of the predictive analytics has given us a significant competitive advantage in a highly volatile market.",
    author: "Dr. Alexandra Chen",
    position: "Chief Innovation Officer",
    company: "Quantum Dynamics",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
    verified: true
  },
  {
    id: 2,
    quote: "After evaluating numerous enterprise AI platforms, this solution stands apart with its unparalleled processing capabilities and intuitive interface. Our ROI exceeded projections by 215% within the first quarter of implementation.",
    author: "Marcus Blackwell",
    position: "Director of Technology",
    company: "Nexus Global",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
    verified: true
  },
  {
    id: 3,
    quote: "The integration was seamless and the dedicated support team ensured our specific requirements were met with precision. This partnership has been instrumental in our digital transformation journey and has exceeded our expectations.",
    author: "Sophia Nakamura",
    position: "VP of Digital Strategy",
    company: "Meridian Enterprises",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
    verified: true
  },
  {
    id: 4,
    quote: "We've tried multiple AI solutions before, but none delivered the level of accuracy and insights that this platform provides. The ROI has been remarkable, and the platform continues to evolve with our needs.",
    author: "James Wilson",
    position: "Head of Analytics",
    company: "Global Innovations",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
    verified: true
  },
  {
    id: 5,
    quote: "The quantum neural networks have revolutionized how we approach market analysis. We're now able to identify patterns and opportunities that were previously invisible to us, giving us a significant edge over competitors.",
    author: "Elena Rodriguez",
    position: "Chief Data Officer",
    company: "Stellar Technologies",
    imageUrl: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 4,
    verified: true
  }
];

const TestimonialCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="testimonial-carousel">
      <div className="relative overflow-hidden">
        <div 
          className={`testimonial-slider flex transition-transform duration-500 ease-in-out`}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-slide w-full flex-shrink-0">
              <div className="max-w-3xl mx-auto">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <span className="text-sm text-purple-300 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Verified Result
                    </span>
                  )}
                </div>
                
                <blockquote className="text-xl italic text-gray-200 mb-8 relative">
                  <span className="text-4xl text-purple-400/30 absolute -top-4 -left-4">"</span>
                  {testimonial.quote}
                  <span className="text-4xl text-purple-400/30 absolute -bottom-10 -right-4">"</span>
                </blockquote>
                
                <div className="flex items-center">
                  {testimonial.imageUrl && (
                    <div className="mr-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-purple-400/30">
                        <img src={testimonial.imageUrl} alt={testimonial.author} className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-white text-lg">{testimonial.author}</p>
                    <p className="text-gray-400">{testimonial.position}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button 
          className="carousel-control left-control"
          onClick={prevTestimonial}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button 
          className="carousel-control right-control"
          onClick={nextTestimonial}
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      
      <div className="carousel-indicators">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`carousel-indicator ${index === activeIndex ? 'active' : ''}`}
            onClick={() => {
              if (isAnimating) return;
              setIsAnimating(true);
              setActiveIndex(index);
              setTimeout(() => setIsAnimating(false), 500);
            }}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;