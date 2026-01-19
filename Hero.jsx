import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Zap } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const Hero = () => {
    const { openModal } = useModal();
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-background border-b border-black">

            {/* Grid Background - Made slightly more prominent for depth */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <div className="inline-flex items-center gap-2 py-2 px-4 bg-black text-white text-xs font-bold uppercase tracking-widest mb-8 shadow-lg">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                Live Metrics: ROI +450%
                            </div>

                            <h1 className="text-7xl md:text-9xl font-black leading-[0.9] mb-8 text-black tracking-tighter uppercase relative z-20">
                                Velocity <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">At Scale.</span>
                            </h1>

                            <p className="text-xl md:text-2xl font-bold text-black max-w-2xl mb-12 border-l-4 border-primary pl-6 bg-white/50 backdrop-blur-sm py-2">
                                We don't just market. We engineer <span className="text-primary bg-primary/10 px-1">explosive growth</span> for ambitious brands.
                                Data-driven. Relentless. Results-obsessed.
                            </p>

                            <div className="flex flex-col md:flex-row gap-6 relative z-20">
                                <button onClick={openModal} className="px-10 py-5 bg-primary text-white font-black uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-3 text-lg transform hover:-translate-y-1 shadow-xl hover:shadow-2xl">
                                    Dominate Market
                                    <ArrowRight size={24} strokeWidth={3} />
                                </button>
                                <button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })} className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-50 transition-all border-2 border-black flex items-center justify-center gap-3 text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                                    See Case Studies
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual Side - Neo-Brutalist Floating Card */}
                    <div className="hidden lg:block lg:col-span-5 relative h-full min-h-[600px] perspective-1000">

                        {/* Abstract shapes / Velocity Trails Background Layer */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/20 rounded-full z-0 dashed-circle"
                        />
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-black/10 rounded-full z-0"
                        />

                        {/* Floating Image Card */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="relative z-10 w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1492551557933-34265f7af79e?q=80&w=1974&auto=format&fit=crop"
                                alt="Velocity and Motion"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                            {/* Overlay Text in Image */}
                            <div className="absolute bottom-8 left-8">
                                <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest mb-1">
                                    <Zap size={16} fill="currentColor" />
                                    Speed
                                </div>
                                <h3 className="text-white text-2xl font-black uppercase">Market <br />Disruption</h3>
                            </div>
                        </motion.div>

                        {/* Floating Glassmorphism Stat Box - Separated */}
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="absolute -bottom-10 -left-10 z-20 bg-white/10 backdrop-blur-xl border border-white/40 p-6 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] w-64"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <TrendingUp size={32} className="text-primary" />
                                <span className="text-xs font-bold bg-primary/20 text-primary px-2 py-1 rounded-full uppercase">Live</span>
                            </div>
                            <div className="text-5xl font-black text-black mb-1">+320%</div>
                            <div className="text-xs font-bold uppercase tracking-widest text-gray-800">Year over Year Growth</div>

                            {/* Mini graph line visual */}
                            <div className="w-full h-1 bg-gray-200 mt-4 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "85%" }}
                                    transition={{ duration: 1.5, delay: 1 }}
                                    className="h-full bg-primary"
                                />
                            </div>
                        </motion.div>

                        {/* Decorative Floating Element Top Right */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 z-20 bg-black text-white p-4 rounded-xl shadow-xl border border-gray-700"
                        >
                            <div className="text-2xl font-black">#1</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Agency Rank</div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
