import { useState, useEffect } from 'react';

// ─── Types ─────────────────────────────────────────────────────────────────

export interface Room {
    id: string;
    name: string;
    description: string;
    price: number;
    size: number;
    capacity: number;
    features: string[];
    imageUrl: string;
}

export interface Booking {
    id: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    totalPrice: number;
    customerName: string;
    email: string;
}

// ─── Static Room Data ───────────────────────────────────────────────────────
// Images sourced from Unsplash (reliable, royalty-free)

export const ROOMS: Room[] = [
    {
        id: 'ocean-suite',
        name: 'Oceanfront Suite',
        description: 'Breathtaking 180-degree ocean views with a private balcony, plunge pool, and bespoke butler service.',
        price: 850,
        size: 85,
        capacity: 2,
        features: ['Plunge Pool', 'Ocean View', 'King Bed', 'Butler Service'],
        imageUrl:
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&auto=format&fit=crop&q=80',
    },
    {
        id: 'garden-villa',
        name: 'Garden Sanctuary Villa',
        description: 'Secluded in lush tropical gardens with a private courtyard, outdoor shower, and kitchenette.',
        price: 650,
        size: 110,
        capacity: 4,
        features: ['Private Garden', 'Outdoor Shower', 'Two Bedrooms', 'Kitchenette'],
        imageUrl:
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80',
    },
    {
        id: 'penthouse',
        name: 'The Azure Penthouse',
        description: 'The epitome of luxury spanning the entire top floor with a private infinity-edge pool and panoramic views.',
        price: 2400,
        size: 240,
        capacity: 6,
        features: ['Infinity Pool', 'Panoramic Views', 'Private Chef', 'Helipad Access'],
        imageUrl:
            'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&auto=format&fit=crop&q=80',
    },
];

// ─── localStorage Key ───────────────────────────────────────────────────────
const STORAGE_KEY = 'azure_bookings';

// ─── Hook ───────────────────────────────────────────────────────────────────

export const useBooking = () => {
    const [bookings, setBookings] = useState<Booking[]>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? (JSON.parse(saved) as Booking[]) : [];
        } catch {
            return [];
        }
    });

    // Persist bookings to localStorage on every change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    }, [bookings]);

    /** Add a new booking and return the created record (with generated ID). */
    const addBooking = (bookingData: Omit<Booking, 'id'>): Booking => {
        const newBooking: Booking = {
            ...bookingData,
            id: Math.random().toString(36).substring(2, 11).toUpperCase(),
        };
        setBookings((prev) => [...prev, newBooking]);
        return newBooking;
    };

    /**
     * Returns rooms that are "available" for the selected date range.
     * Uses a simple deterministic simulation so the UI feels dynamic.
     */
    const getAvailableRooms = (checkIn: string | Date): Room[] => {
        const day = new Date(checkIn).getDate();
        if (day % 4 === 0) return ROOMS.filter((r) => r.id !== 'penthouse');
        if (day % 5 === 0) return ROOMS.filter((r) => r.id !== 'ocean-suite');
        return [...ROOMS];
    };

    return { bookings, addBooking, getAvailableRooms, rooms: ROOMS };
};
