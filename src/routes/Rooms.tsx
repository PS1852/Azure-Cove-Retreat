import { useBooking } from '../hooks/useBooking';
import RoomCard from '../components/RoomCard';

const Rooms = () => {
    const { rooms } = useBooking();

    return (
        <div className="animate-fade-in-up bg-[#faf9f6] min-h-screen pb-24">
            {/* Header */}
            <div className="bg-[#0a1f44] text-white py-24 px-4 text-center">
                <h1 className="font-serif text-4xl md:text-5xl mb-6">Suites & Villas</h1>
                <div className="w-16 h-1 bg-[#c9a45e] mx-auto mb-6"></div>
                <p className="max-w-2xl mx-auto text-gray-300 font-light">
                    Experience unmatched opulence in accommodations designed to harmonize with their surroundings. Retreat to your personal oasis of calm.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map(room => (
                        <RoomCard key={room.id} room={room} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Rooms;
