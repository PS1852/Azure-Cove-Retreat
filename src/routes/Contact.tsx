import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="animate-fade-in-up bg-[#faf9f6] min-h-screen">
            <div className="bg-[#0a1f44] text-white py-24 px-4 text-center">
                <h1 className="font-serif text-4xl md:text-5xl mb-6">Contact Us</h1>
                <div className="w-16 h-1 bg-[#c9a45e] mx-auto mb-6"></div>
                <p className="max-w-2xl mx-auto text-gray-300 font-light">
                    Our concierge team is at your service round the clock to ensure your stay is flawless. Let us know how we can assist.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    <div>
                        <h2 className="font-serif text-3xl text-[#0a1f44] mb-8">Get in Touch</h2>
                        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e] bg-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e] bg-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e] bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Inquiry Type</label>
                                <select className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e] bg-white text-gray-700">
                                    <option>Reservations</option>
                                    <option>Concierge</option>
                                    <option>Events & Weddings</option>
                                    <option>General Support</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea rows={5} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c9a45e] focus:ring-1 focus:ring-[#c9a45e] bg-white"></textarea>
                            </div>
                            <button
                                type="submit"
                                className="bg-[#c9a45e] hover:bg-[#b5904d] text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold transition"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    <div className="bg-white p-12 shadow-xl border border-gray-100 flex flex-col justify-center">
                        <h3 className="font-serif text-2xl text-[#0a1f44] mb-8">Contact Information</h3>

                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="bg-[#f0eadd] p-3 rounded-full mr-6 shrink-0">
                                    <Mail className="h-6 w-6 text-[#c9a45e]" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#0a1f44] uppercase tracking-wider text-sm mb-1">Email</h4>
                                    <a href="mailto:reservations@azurecove.com" className="text-gray-600 hover:text-[#c9a45e] transition">
                                        reservations@azurecove.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-[#f0eadd] p-3 rounded-full mr-6 shrink-0">
                                    <Phone className="h-6 w-6 text-[#c9a45e]" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#0a1f44] uppercase tracking-wider text-sm mb-1">Phone</h4>
                                    <a href="tel:+61755500177" className="text-gray-600 hover:text-[#c9a45e] transition">
                                        +61 7 5550 0177
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-[#f0eadd] p-3 rounded-full mr-6 shrink-0">
                                    <MapPin className="h-6 w-6 text-[#c9a45e]" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#0a1f44] uppercase tracking-wider text-sm mb-1">Address</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        124 Azure Drive<br />
                                        Gold Coast, QLD 4217<br />
                                        Australia
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-[#f0eadd] p-3 rounded-full mr-6 shrink-0">
                                    <Clock className="h-6 w-6 text-[#c9a45e]" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-[#0a1f44] uppercase tracking-wider text-sm mb-1">Reception Hours</h4>
                                    <p className="text-gray-600">
                                        24/7 Concierge Service
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
