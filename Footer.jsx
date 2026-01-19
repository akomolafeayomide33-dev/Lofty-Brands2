import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Linkedin, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleScroll = (id) => {
        if (location.pathname === '/') {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate(`/#${id}`);
        }
    };

    return (
        <footer className="bg-black text-white py-20 border-t border-gray-900">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12">

                    <div className="max-w-md">
                        <Link to="/" className="text-4xl font-black text-white tracking-tighter uppercase italic mb-6 block">
                            Lofty<span className="text-primary">Brands.</span>
                        </Link>
                        <p className="text-gray-400 text-lg font-medium leading-relaxed">
                            We build high-velocity growth engines for ambitious brands. Stop competing. Start dominating.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-20">
                        <div>
                            <h4 className="font-bold uppercase tracking-widest text-gray-500 mb-6 text-sm">Agency</h4>
                            <ul className="space-y-4 font-bold">
                                <li><button onClick={() => handleScroll('agency')} className="hover:text-primary transition-colors uppercase">About</button></li>
                                <li><button onClick={() => handleScroll('services')} className="hover:text-primary transition-colors uppercase">Services</button></li>
                                <li><button onClick={() => handleScroll('work')} className="hover:text-primary transition-colors uppercase">Work</button></li>
                                <li><button onClick={() => handleScroll('contact')} className="hover:text-primary transition-colors uppercase">Contact</button></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold uppercase tracking-widest text-gray-500 mb-6 text-sm">Legal</h4>
                            <ul className="space-y-4 font-bold">
                                <li><Link to="/privacy" className="hover:text-primary transition-colors uppercase">Privacy Policy</Link></li>
                                <li><Link to="/terms" className="hover:text-primary transition-colors uppercase">Terms of Service</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold uppercase tracking-widest text-gray-500 mb-6 text-sm">Social</h4>
                            <div className="flex gap-4">
                                <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-primary hover:text-white transition-all"><Linkedin size={20} /></a>
                                <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-primary hover:text-white transition-all"><Twitter size={20} /></a>
                                <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-primary hover:text-white transition-all"><Instagram size={20} /></a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="mt-20 pt-8 border-t border-gray-900 text-center text-gray-600 font-bold uppercase text-xs tracking-widest">
                    &copy; {new Date().getFullYear()} Lofty Brands Agency. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
