import { useState } from 'react';
import type { Room } from '../hooks/useBooking';
import { Users, Maximize, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RoomCardProps {
    room: Room;
    onSelect?: (room: Room) => void;
    isSelected?: boolean;
}

const RoomCard = ({ room, onSelect, isSelected }: RoomCardProps) => {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <div
                className={`group relative overflow-hidden bg-white shadow-xl transition-all duration-500 hover:shadow-2xl flex flex-col h-full
          ${isSelected ? 'ring-2 ring-[#c9a45e]' : ''}
        `}
            >
                <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setShowModal(true)}>
                    <img
                        src={room.imageUrl}
                        alt={room.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <div>
                            <span className="bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0a1f44]">
                                From ${room.price} / Night
                            </span>
                        </div>
                        <button className="bg-[#0a1f44]/80 hover:bg-[#0a1f44] backdrop-blur text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 text-sm">
                            <span className="sr-only">View Details</span>
                            <Maximize className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-serif text-2xl text-[#0a1f44] mb-2">{room.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{room.description}</p>

                    <div className="flex items-center space-x-4 mb-6 text-sm text-gray-500 border-b border-gray-100 pb-4">
                        <div className="flex items-center">
                            <Users className="w-4 h-4 mr-1 text-[#c9a45e]" />
                            <span>Up to {room.capacity}</span>
                        </div>
                        <div className="flex items-center">
                            <Maximize className="w-4 h-4 mr-1 text-[#c9a45e]" />
                            <span>{room.size} sqm</span>
                        </div>
                    </div>

                    <div className="mt-auto">
                        {onSelect ? (
                            <button
                                onClick={() => onSelect(room)}
                                className={`w-full py-3 px-4 transition-colors uppercase tracking-wider text-sm font-semibold flex items-center justify-center
                  ${isSelected
                                        ? 'bg-[#0a1f44] text-white'
                                        : 'bg-transparent border border-[#0a1f44] text-[#0a1f44] hover:bg-[#0a1f44] hover:text-white'
                                    }
                `}
                            >
                                {isSelected && <Check className="w-4 h-4 mr-2" />}
                                {isSelected ? 'Selected' : 'Select Room'}
                            </button>
                        ) : (
                            <Link
                                to="/booking"
                                className="block w-full text-center py-3 px-4 bg-transparent border border-[#0a1f44] text-[#0a1f44] hover:bg-[#0a1f44] hover:text-white transition-colors uppercase tracking-wider text-sm font-semibold"
                            >
                                Book Now
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal Preview */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm z-50">
                    <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
                        <div className="relative h-72 sm:h-96">
                            <img src={room.imageUrl} alt={room.name} className="w-full h-full object-cover" />
                            <button
                                onClick={() => setShowModal(false)}
                                className="absolute top-4 right-4 bg-white p-2 rounded-full text-gray-800 hover:text-red-500 transition shadow-lg"
                            >
                                <XIcon className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="font-serif text-3xl text-[#0a1f44]">{room.name}</h2>
                                <div className="text-right">
                                    <span className="block text-2xl font-serif text-[#0a1f44]">${room.price}</span>
                                    <span className="text-sm text-gray-500 uppercase tracking-widest">Per Night</span>
                                </div>
                            </div>
                            <p className="text-gray-600 mb-8 leading-relaxed">{room.description} Experience luxury tailored to your every need, with exquisite details and premium amenities bringing your stay to full fruition.</p>

                            <h4 className="font-serif text-xl mb-4 text-[#c9a45e]">Room Features</h4>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {room.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center text-gray-700">
                                        <Check className="w-4 h-4 mr-2 text-[#c9a45e]" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end gap-4">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-6 py-2 border border-gray-300 text-gray-600 hover:bg-gray-50 transition uppercase tracking-wider text-sm font-medium"
                                >
                                    Close
                                </button>
                                <Link
                                    to="/booking"
                                    className="px-6 py-2 bg-[#c9a45e] hover:bg-[#b5904d] text-white transition uppercase tracking-wider text-sm font-medium"
                                >
                                    Book This Room
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

// Helper for modal close
const XIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export default RoomCard;
