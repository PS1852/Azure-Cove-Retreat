import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isBefore, startOfToday } from 'date-fns';

interface BookingCalendarProps {
    checkIn: Date | null;
    checkOut: Date | null;
    onChange: (dates: { checkIn: Date | null; checkOut: Date | null }) => void;
}

const BookingCalendar = ({ checkIn, checkOut, onChange }: BookingCalendarProps) => {
    const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
    const today = startOfToday();

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const days = eachDayOfInterval({
        start: startOfMonth(currentMonth),
        end: endOfMonth(currentMonth)
    });

    const handleDateClick = (date: Date) => {
        if (isBefore(date, today)) return;

        if (!checkIn || (checkIn && checkOut)) {
            onChange({ checkIn: date, checkOut: null });
        } else if (isBefore(date, checkIn)) {
            onChange({ checkIn: date, checkOut: null });
        } else {
            onChange({ checkIn, checkOut: date });
        }
    };

    return (
        <div className="bg-white p-6 shadow-xl border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-xl text-[#0a1f44] font-semibold">
                    {format(currentMonth, 'MMMM yyyy')}
                </h3>
                <div className="flex space-x-2">
                    <button
                        onClick={prevMonth}
                        disabled={isBefore(currentMonth, startOfMonth(today))}
                        className="p-2 border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                        onClick={nextMonth}
                        className="p-2 border border-gray-200 hover:bg-gray-50 transition"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                    <div key={day} className="text-xs font-semibold uppercase tracking-wider text-gray-400 py-2">
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: days[0].getDay() }).map((_, i) => (
                    <div key={`empty-${i}`} className="h-10"></div>
                ))}

                {days.map(date => {
                    const isPast = isBefore(date, today);
                    const isCheckIn = checkIn && isSameDay(date, checkIn);
                    const isCheckOut = checkOut && isSameDay(date, checkOut);
                    const isBetween = checkIn && checkOut && date > checkIn && date < checkOut;

                    return (
                        <button
                            key={date.toString()}
                            onClick={() => handleDateClick(date)}
                            disabled={isPast}
                            className={`
                h-10 w-full flex items-center justify-center text-sm transition-all relative
                ${!isSameMonth(date, currentMonth) ? 'text-gray-300' : 'text-gray-700'}
                ${isPast ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100 cursor-pointer'}
                ${isBetween ? 'bg-[#f0eadd] text-[#0a1f44]' : ''}
                ${(isCheckIn || isCheckOut) ? 'bg-[#c9a45e] text-white font-semibold' : ''}
                ${isCheckIn ? 'rounded-l-md' : ''}
                ${isCheckOut ? 'rounded-r-md' : ''}
                ${(!isCheckIn && !isCheckOut && !isBetween) ? 'rounded' : ''}
              `}
                        >
                            {format(date, 'd')}
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between text-sm">
                <div>
                    <span className="block text-gray-500 uppercase tracking-wider text-xs font-semibold mb-1">Check-in</span>
                    <span className="font-medium text-[#0a1f44]">{checkIn ? format(checkIn, 'MMM d, yyyy') : '--'}</span>
                </div>
                <div className="text-right">
                    <span className="block text-gray-500 uppercase tracking-wider text-xs font-semibold mb-1">Check-out</span>
                    <span className="font-medium text-[#0a1f44]">{checkOut ? format(checkOut, 'MMM d, yyyy') : '--'}</span>
                </div>
            </div>
        </div>
    );
};

export default BookingCalendar;
