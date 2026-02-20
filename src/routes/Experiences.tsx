import { Compass, Sparkles, Utensils } from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────────────────

interface ExperienceSection {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    reverse?: boolean;
}

// ─── Data ───────────────────────────────────────────────────────────────────
// All images: landscape / nature / food photography — family-safe

const experiences: ExperienceSection[] = [
    {
        icon: Compass,
        title: 'Curated Excursions',
        description:
            'Embrace the allure of crystal-clear waters and lush landscapes through our private yacht charters, guided rainforest hikes, and bespoke cultural tours. Every adventure is individually tailored to match your personal interests.',
        imageUrl:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
        imageAlt: 'Tropical beach and ocean scenery',
    },
    {
        icon: Utensils,
        title: 'Epicurean Journeys',
        description:
            'Savor world-class culinary creations by our Michelin-starred Executive Chef. Our restaurants offer everything from romantic beachfront dining under the stars to exquisite tasting menus reflecting the essence of local flavors.',
        imageUrl:
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=80',
        imageAlt: 'Fine dining table setting',
        reverse: true,
    },
    {
        icon: Sparkles,
        title: 'Holistic Wellness Spa',
        description:
            'Find your center at our transformative spa sanctuary. Rejuvenate with ancient holistic therapies, hot stone massages, and bespoke facials using organic botanicals designed to restore balance to mind, body, and spirit.',
        imageUrl:
            'https://images.unsplash.com/photo-1510171550359-83f0e37fcbbc?w=800&auto=format&fit=crop&q=80',
        imageAlt: 'Serene spa and wellness setting',
    },
];

// ─── Component ───────────────────────────────────────────────────────────────

const Experiences = () => {
    return (
        <div className="animate-fade-in-up">
            {/* Hero Banner */}
            <div className="relative h-[60vh] flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&auto=format&fit=crop&q=80"
                        alt="Luxury resort pool and ocean view"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                        Moments to Remember
                    </h1>
                    <div className="w-16 h-1 bg-[#c9a45e] mx-auto" aria-hidden="true" />
                </div>
            </div>

            {/* Experience Sections */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-24">
                {experiences.map(({ icon: Icon, title, description, imageUrl, imageAlt, reverse }) => (
                    <div
                        key={title}
                        className={`grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center ${reverse ? 'md:[direction:rtl]' : ''
                            }`}
                    >
                        {/* Text Block */}
                        <div className={reverse ? 'md:[direction:ltr]' : ''}>
                            <Icon className="w-10 h-10 text-[#c9a45e] mb-6" aria-hidden="true" />
                            <h2 className="font-serif text-3xl text-[#0a1f44] mb-4">{title}</h2>
                            <p className="text-gray-600 leading-relaxed font-light">{description}</p>
                        </div>

                        {/* Image Block */}
                        <div className={`relative h-96 group overflow-hidden ${reverse ? 'md:[direction:ltr]' : ''}`}>
                            <img
                                src={imageUrl}
                                alt={imageAlt}
                                className="w-full h-full object-cover transition-transform duration-[8s] group-hover:scale-110"
                                loading="lazy"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Experiences;
