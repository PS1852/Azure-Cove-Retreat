import { Waves, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#0a1f44] text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 mb-6">
                            <Waves className="h-8 w-8 text-[#c9a45e]" />
                            <span className="font-serif text-2xl font-bold tracking-wider">
                                AZURE COVE
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Experience unparalleled luxury and tranquility at our exclusive coastal retreat. Where the ocean meets refined elegance.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-serif text-xl mb-6 text-[#c9a45e]">Contact</h4>
                        <div className="space-y-4 text-sm text-gray-300">
                            <p className="flex items-start">
                                <MapPin className="h-5 w-5 mr-3 text-[#c9a45e] shrink-0" />
                                <span>124 Azure Drive,<br />Gold Coast, QLD 4217<br />Australia</span>
                            </p>
                            <p className="flex items-center">
                                <Phone className="h-5 w-5 mr-3 text-[#c9a45e]" />
                                <span>+61 7 5550 0177</span>
                            </p>
                            <p className="flex items-center">
                                <Mail className="h-5 w-5 mr-3 text-[#c9a45e]" />
                                <a href="mailto:reservations@azurecove.com" className="hover:text-white transition-colors">
                                    reservations@azurecove.com
                                </a>
                            </p>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-serif text-xl mb-6 text-[#c9a45e]">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-300">
                            <li><Link to="/rooms" className="hover:text-white transition-colors">Suites & Villas</Link></li>
                            <li><Link to="/experiences" className="hover:text-white transition-colors">Experiences</Link></li>
                            <li><Link to="/booking" className="hover:text-white transition-colors">Reservations</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-xl mb-6 text-[#c9a45e]">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">
                            Subscribe to receive exclusive offers and news.
                        </p>
                        <form className="flex" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-white/10 text-white placeholder-gray-400 px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-[#c9a45e]"
                            />
                            <button
                                type="submit"
                                className="bg-[#c9a45e] hover:bg-[#b5904d] px-4 py-2 transition-colors uppercase text-xs font-semibold tracking-wider"
                            >
                                Join
                            </button>
                        </form>
                        <div className="mt-8 flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Azure Cove Retreat. All rights reserved.</p>
                    <div className="mt-4 md:mt-0 space-x-6">
                        <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
