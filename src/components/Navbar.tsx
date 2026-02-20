import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Waves, Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Suites & Villas', path: '/rooms' },
        { name: 'Experiences', path: '/experiences' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 dark:bg-slate-900/95 shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2">
                        <Waves className={`h-8 w-8 ${scrolled ? 'text-[#0a1f44]' : 'text-[#0a1f44] sm:text-white'}`} />
                        <span className={`font-serif text-2xl font-bold tracking-wider ${scrolled ? 'text-[#0a1f44] dark:text-white' : 'text-[#0a1f44] sm:text-white'}`}>
                            AZURE COVE
                        </span>
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm tracking-widest uppercase font-medium transition-colors ${location.pathname === link.path
                                    ? 'text-[#c9a45e]'
                                    : scrolled ? 'text-gray-800 dark:text-gray-200 hover:text-[#c9a45e]' : 'text-gray-800 sm:text-white hover:text-[#c9a45e]'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full transition-colors ${scrolled ? 'text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800' : 'text-gray-800 sm:text-white hover:bg-white/10'}`}
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        </button>
                        <Link
                            to="/booking"
                            className="bg-[#c9a45e] hover:bg-[#b5904d] text-white px-6 py-2 rounded-sm text-sm uppercase tracking-wider transition-colors"
                        >
                            Book Now
                        </Link>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={scrolled ? 'text-[#0a1f44] dark:text-white' : 'text-[#0a1f44] sm:text-white'}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-slate-900 shadow-lg absolute w-full left-0 top-full transition-colors duration-300">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block px-3 py-4 text-center text-[#0a1f44] dark:text-gray-200 w-full border-b border-gray-100 dark:border-slate-800 uppercase tracking-widest text-sm font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={toggleTheme}
                            className="block w-full py-4 text-center text-[#0a1f44] dark:text-gray-200 border-b border-gray-100 dark:border-slate-800 uppercase tracking-widest text-sm font-medium transition-colors"
                        >
                            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                        </button>
                        <Link
                            to="/booking"
                            className="block w-full text-center px-3 py-4 mt-2 bg-[#c9a45e] text-white font-medium uppercase tracking-widest text-sm"
                        >
                            Book Now
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
