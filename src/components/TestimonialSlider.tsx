import { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        content: "Our stay at Azure Cove was nothing short of magical. The attention to detail in the Oceanfront Suite exceeded all expectations. We will certainly be returning.",
        author: "Eleanor & James R.",
        role: "Honeymooners"
    },
    {
        id: 2,
        content: "The epitome of luxury. From the private chef to the secluded beach access, every moment was perfectly curated. A true sanctuary for the soul.",
        author: "Marcus T.",
        role: "CEO, Tech Innovations"
    },
    {
        id: 3,
        content: "Unparalleled service and breathtaking views. Azure Cove manages to blend world-class luxury with genuine warmth. An unforgettable experience.",
        author: "Sarah L.",
        role: "Travel Journalist"
    }
];

const TestimonialSlider = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-[#0a1f44] text-white py-24 relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full border border-white/5 opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 rounded-full border border-white/5 opacity-50 pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="flex justify-center mb-8">
                    <Quote className="h-12 w-12 text-[#c9a45e] opacity-80" />
                </div>

                <div className="relative h-[250px] sm:h-[200px] flex flex-col items-center justify-center">
                    {testimonials.map((testimonial, idx) => (
                        <div
                            key={testimonial.id}
                            className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out flex flex-col items-center text-center
                ${idx === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}
              `}
                        >
                            <p className="font-serif text-xl sm:text-2xl md:text-3xl leading-relaxed italic mb-8 px-4 font-light text-gray-100">
                                "{testimonial.content}"
                            </p>
                            <div>
                                <p className="font-semibold uppercase tracking-widest text-[#c9a45e] text-sm mb-1">{testimonial.author}</p>
                                <p className="text-gray-400 text-xs tracking-wider uppercase">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-12 space-x-3">
                    {testimonials.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrent(idx)}
                            className={`w-2 h-2 rounded-full transition-all duration-300
                ${idx === current ? 'w-8 bg-[#c9a45e]' : 'bg-white/30 hover:bg-white/50'}
              `}
                            aria-label={`Go to testimonial ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TestimonialSlider;
