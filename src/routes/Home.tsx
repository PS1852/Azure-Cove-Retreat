import { Link } from 'react-router-dom';
import { ArrowRight, Waves } from 'lucide-react';
import TestimonialSlider from '../components/TestimonialSlider';
import { useBooking } from '../hooks/useBooking';
import RoomCard from '../components/RoomCard';

const Home = () => {
    const { rooms } = useBooking();
    const featuredRooms = rooms.slice(0, 2);

    return (
        <div className="animate-fade-in-up">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center -mt-20">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1920&auto=format&fit=crop&q=80"
                        alt="Azure Cove Retreat Landscape"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
                    <Waves className="h-16 w-16 text-[#c9a45e] mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 tracking-wide drop-shadow-md">
                        Unwind in Luxury.
                    </h1>
                    <p className="text-xl text-gray-200 mb-10 max-w-2xl font-light tracking-wide leading-relaxed">
                        Discover a private sanctuary where pristine ocean views meet unparalleled elegance. Your curated escape awaits at Azure Cove.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/booking"
                            className="bg-[#c9a45e] hover:bg-[#b5904d] text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold transition-all hover:scale-105"
                        >
                            Reserve Your Stay
                        </Link>
                        <Link
                            to="/rooms"
                            className="bg-transparent border border-white text-white hover:bg-white hover:text-[#0a1f44] px-8 py-4 uppercase tracking-widest text-sm font-semibold transition-all"
                        >
                            Explore Suites
                        </Link>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="font-serif text-4xl text-[#0a1f44] mb-8">A Haven of Tranquility</h2>
                    <div className="w-16 h-1 bg-[#c9a45e] mx-auto mb-8"></div>
                    <p className="text-gray-600 leading-relaxed text-lg font-light">
                        Set against the stunning backdrop of the gold coast shoreline, Azure Cove Retreat redefines luxury living. Our philosophy centers on anticipating your every need before realizing it yourself, providing an intimate oasis where every detail is meticulously crafted.
                    </p>
                </div>
            </section>

            {/* Featured Suites */}
            <section className="py-24 bg-[#faf9f6]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div>
                            <h2 className="font-serif text-4xl text-[#0a1f44] mb-4">Timeless Elegance</h2>
                            <p className="text-gray-600 font-light">Select from our array of exquisitely designed suites & villas.</p>
                        </div>
                        <Link to="/rooms" className="hidden md:flex items-center text-[#c9a45e] hover:text-[#0a1f44] font-semibold tracking-wider uppercase text-sm group transition-colors mt-6 md:mt-0">
                            View All Suites
                            <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {featuredRooms.map(room => (
                            <RoomCard key={room.id} room={room} />
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/rooms" className="inline-flex items-center text-[#c9a45e] hover:text-[#0a1f44] font-semibold tracking-wider uppercase text-sm mb-6 transition-colors">
                            View All Suites
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <TestimonialSlider />
        </div>
    );
};

export default Home;
