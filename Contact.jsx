import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-primary text-white relative overflow-hidden">

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Info Side */}
                    <div>
                        <h2 className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter mb-8 leading-[0.85]">
                            Let's <br />
                            <span className="text-black">Disrupt.</span>
                        </h2>
                        <p className="text-black text-2xl font-bold mb-12 max-w-md leading-tight">
                            Ready to stop playing safe and start dominating? We only work with brands ready for exponential growth.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="p-4 bg-black text-white group-hover:bg-white group-hover:text-primary transition-colors">
                                    <Mail size={32} />
                                </div>
                                <div>
                                    <h4 className="text-black font-black uppercase tracking-widest text-sm mb-1">Inquiries</h4>
                                    <p className="text-white text-3xl font-black tracking-tight">hello@loftybrands.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="p-4 bg-black text-white group-hover:bg-white group-hover:text-primary transition-colors">
                                    <Phone size={32} />
                                </div>
                                <div>
                                    <h4 className="text-black font-black uppercase tracking-widest text-sm mb-1">Direct Line</h4>
                                    <p className="text-white text-3xl font-black tracking-tight">+1.800.SCALE.UP</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="bg-white p-8 md:p-12 border-4 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="text-3xl font-black text-black uppercase mb-8">Request Audit</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-black uppercase tracking-widest mb-2">Name</label>
                                    <input type="text" className="w-full bg-gray-100 border-2 border-black p-4 text-black font-bold focus:outline-none focus:bg-white transition-colors" placeholder="YOUR NAME" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-black uppercase tracking-widest mb-2">Company</label>
                                    <input type="text" className="w-full bg-gray-100 border-2 border-black p-4 text-black font-bold focus:outline-none focus:bg-white transition-colors" placeholder="YOUR BRAND" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-black uppercase tracking-widest mb-2">Email</label>
                                <input type="email" className="w-full bg-gray-100 border-2 border-black p-4 text-black font-bold focus:outline-none focus:bg-white transition-colors" placeholder="YOU@COMPANY.COM" />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-black uppercase tracking-widest mb-2">Goals</label>
                                <textarea rows="3" className="w-full bg-gray-100 border-2 border-black p-4 text-black font-bold focus:outline-none focus:bg-white transition-colors resize-none" placeholder="WHAT ARE WE SCALING?" />
                            </div>

                            <button type="submit" className="w-full py-5 bg-black text-white font-black uppercase tracking-widest hover:bg-white hover:text-black border-2 border-black transition-all flex justify-center items-center gap-2 text-lg">
                                Applications Closed (Waitlist)
                                <ArrowRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
