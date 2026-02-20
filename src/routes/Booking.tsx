import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingCalendar from '../components/BookingCalendar';
import RoomCard from '../components/RoomCard';
import { useBooking, type Room } from '../hooks/useBooking';
import { differenceInDays } from 'date-fns';
import { CheckCircle, Info } from 'lucide-react';

const Booking = () => {
    const { getAvailableRooms, addBooking } = useBooking();
    const navigate = useNavigate();
    const [dates, setDates] = useState<{ checkIn: Date | null; checkOut: Date | null }>({
        checkIn: null,
        checkOut: null
    });

    const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        guests: '2',
        specialRequests: ''
    });

    const [bookingComplete, setBookingComplete] = useState<{ id: string } | null>(null);

    useEffect(() => {
        // Update available rooms dynamically when dates change
        if (dates.checkIn && dates.checkOut) {
            const rooms = getAvailableRooms(dates.checkIn);
            setAvailableRooms(rooms);
            // Deselect if previously-selected room is no longer available
            if (selectedRoom && !rooms.find((r) => r.id === selectedRoom.id)) {
                setSelectedRoom(null);
            }
        } else {
            setAvailableRooms(getAvailableRooms(new Date()));
            setSelectedRoom(null);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dates.checkIn, dates.checkOut]);

    const nights = dates.checkIn && dates.checkOut
        ? differenceInDays(dates.checkOut, dates.checkIn)
        : 0;

    const totalPrice = selectedRoom && nights > 0 ? selectedRoom.price * nights : 0;

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedRoom || !dates.checkIn || !dates.checkOut) return;

        const newBooking = addBooking({
            roomId: selectedRoom.id,
            checkIn: dates.checkIn.toISOString(),
            checkOut: dates.checkOut.toISOString(),
            guests: parseInt(form.guests),
            totalPrice,
            customerName: `${form.firstName} ${form.lastName}`,
            email: form.email
        });

        setBookingComplete(newBooking);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (bookingComplete) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-24 text-center animate-fade-in-up">
                <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-8" />
                <h1 className="font-serif text-4xl text-[#0a1f44] mb-4">Reservation Confirmed</h1>
                <p className="text-gray-600 mb-8 text-lg">Thank you for choosing Azure Cove Retreat. Your reservation has been permanently stored.</p>

                <div className="bg-white shadow-xl p-8 border border-gray-100 text-left max-w-lg mx-auto mb-12">
                    <h3 className="uppercase tracking-widest text-[#c9a45e] text-sm font-bold mb-6 pb-4 border-b">Booking Details</h3>
                    <div className="space-y-4 text-gray-700">
                        <p className="flex justify-between">
                            <span className="font-medium text-gray-500">Confirmation ID:</span>
                            <span className="font-mono font-bold">{bookingComplete.id.toUpperCase()}</span>
                        </p>
                        <p className="flex justify-between">
                            <span className="font-medium text-gray-500">Dates:</span>
                            <span>{dates.checkIn?.toLocaleDateString()} - {dates.checkOut?.toLocaleDateString()}</span>
                        </p>
                        <p className="flex justify-between">
                            <span className="font-medium text-gray-500">Guest Name:</span>
                            <span>{form.firstName} {form.lastName}</span>
                        </p>
                        <p className="flex justify-between text-lg mt-6 pt-4 border-t">
                            <span className="font-semibold text-[#0a1f44]">Total Charged:</span>
                            <span className="font-serif font-bold text-[#0a1f44]">${totalPrice}</span>
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="bg-[#0a1f44] text-white px-8 py-3 uppercase tracking-wider text-sm font-semibold hover:bg-[#1a3a70] transition"
                >
                    Return Home
                </button>
            </div>
        );
    }

    return (
        <div className="bg-[#faf9f6] min-h-screen pb-24">
            <div className="bg-[#0a1f44] text-white py-16 px-4 text-center">
                <h1 className="font-serif text-4xl mb-4">Make a Reservation</h1>
                <p className="text-gray-300 font-light max-w-xl mx-auto">Select your dates to check availability and book your luxury escape.</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 animate-fade-in-up">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    <div className="lg:col-span-8 space-y-12">
                        <section>
                            <h2 className="font-serif text-2xl text-[#0a1f44] mb-6 flex items-center">
                                <span className="w-8 h-8 rounded-full bg-[#c9a45e] text-white flex items-center justify-center text-sm font-bold mr-4">1</span>
                                Select Dates
                            </h2>
                            <BookingCalendar
                                checkIn={dates.checkIn}
                                checkOut={dates.checkOut}
                                onChange={setDates}
                            />
                        </section>

                        <section className={(!dates.checkIn || !dates.checkOut) ? 'opacity-50 pointer-events-none transition-opacity' : 'transition-opacity'}>
                            <h2 className="font-serif text-2xl text-[#0a1f44] mb-6 flex items-center">
                                <span className="w-8 h-8 rounded-full bg-[#c9a45e] text-white flex items-center justify-center text-sm font-bold mr-4">2</span>
                                Choose Suite
                            </h2>

                            {(!dates.checkIn || !dates.checkOut) ? (
                                <div className="bg-gray-100 p-8 text-center text-gray-500 flex flex-col items-center">
                                    <Info className="w-8 h-8 mb-4 text-gray-400" />
                                    <p>Please select check-in and check-out dates to view availability.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {availableRooms.map(room => (
                                        <RoomCard
                                            key={room.id}
                                            room={room}
                                            isSelected={selectedRoom?.id === room.id}
                                            onSelect={setSelectedRoom}
                                        />
                                    ))}
                                    {availableRooms.length === 0 && (
                                        <div className="col-span-2 p-8 bg-white border text-center">
                                            <p className="text-gray-500">No rooms available for these dates. Please try another range.</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </section>

                        <section className={!selectedRoom ? 'opacity-50 pointer-events-none transition-opacity' : 'transition-opacity'}>
                            <h2 className="font-serif text-2xl text-[#0a1f44] mb-6 flex items-center">
                                <span className="w-8 h-8 rounded-full bg-[#c9a45e] text-white flex items-center justify-center text-sm font-bold mr-4">3</span>
                                Guest Details
                            </h2>

                            <div className="bg-white p-8 shadow-xl border border-gray-100">
                                <form id="booking-form" onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e]"
                                            value={form.firstName}
                                            onChange={e => setForm({ ...form, firstName: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e]"
                                            value={form.lastName}
                                            onChange={e => setForm({ ...form, lastName: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e]"
                                            value={form.email}
                                            onChange={e => setForm({ ...form, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                                        <select
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e] bg-white text-gray-700"
                                            value={form.guests}
                                            onChange={e => setForm({ ...form, guests: e.target.value })}
                                        >
                                            {[1, 2, 3, 4, 5, 6].map(num => (
                                                <option key={num} value={num} disabled={selectedRoom ? num > selectedRoom.capacity : false}>
                                                    {num} Guest{num > 1 ? 's' : ''} {selectedRoom && num > selectedRoom.capacity ? '(Exceeds Capacity)' : ''}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-span-full">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
                                        <textarea
                                            rows={4}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e]"
                                            value={form.specialRequests}
                                            onChange={e => setForm({ ...form, specialRequests: e.target.value })}
                                        ></textarea>
                                    </div>
                                </form>
                            </div>
                        </section>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="sticky top-24 bg-white shadow-xl border border-gray-100 p-8">
                            <h3 className="font-serif text-2xl text-[#0a1f44] border-b pb-4 mb-6">Summary</h3>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <span className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Check In</span>
                                    <span className="font-medium">{dates.checkIn ? dates.checkIn.toLocaleDateString() : 'Select date'}</span>
                                </div>
                                <div>
                                    <span className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Check Out</span>
                                    <span className="font-medium">{dates.checkOut ? dates.checkOut.toLocaleDateString() : 'Select date'}</span>
                                </div>

                                {selectedRoom && (
                                    <div className="pt-4 border-t border-gray-100">
                                        <span className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Suite</span>
                                        <span className="font-serif text-lg text-[#0a1f44]">{selectedRoom.name}</span>
                                    </div>
                                )}
                            </div>

                            <div className="bg-gray-50 p-4 rounded mb-8">
                                <div className="flex justify-between mb-2 text-sm text-gray-600">
                                    <span>${selectedRoom?.price || 0} x {nights} nights</span>
                                    <span>${totalPrice}</span>
                                </div>
                                <div className="flex justify-between mb-4 text-sm text-gray-600">
                                    <span>Taxes & Fees</span>
                                    <span>Included</span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-4">
                                    <span className="font-semibold text-gray-800">Total</span>
                                    <span className="font-serif text-2xl text-[#0a1f44] font-bold">${totalPrice}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                form="booking-form"
                                disabled={!selectedRoom || !dates.checkIn || !dates.checkOut}
                                className={`w-full py-4 uppercase tracking-widest text-sm font-semibold transition
                  ${(!selectedRoom || !dates.checkIn || !dates.checkOut)
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'bg-[#c9a45e] hover:bg-[#b5904d] text-white'
                                    }
                `}
                            >
                                Confirm Reservation
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Booking;
