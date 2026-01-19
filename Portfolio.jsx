import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
    {
        title: "Apex Fitness",
        category: "Scaling",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
        metric: "+400% ARR",
        highlight: true
    },
    {
        title: "Nebula Stream",
        category: "Launch",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
        metric: "1M Users in 30 Days",
        highlight: false
    },
    {
        title: "Cobalt Finance",
        category: "Brand",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        metric: "Series B Secured",
        highlight: true
    }
];

const Portfolio = () => {
    return (
        <section id="work" className="py-32 bg-black text-white relative border-b border-black">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24">
                    <div>
                        <span className="text-primary font-bold tracking-[0.2em] uppercase mb-2 block">Proven Results</span>
                        <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter">
                            Case <span className="text-stroke-white text-transparent">Studies</span>
                        </h2>
                    </div>
                    <button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })} className="hidden md:flex items-center gap-2 text-white font-bold uppercase tracking-widest hover:text-primary transition-colors">
                        View Full Archive <ArrowUpRight />
                    </button>
                </div>

                <div className="flex flex-col gap-16">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border-t border-gray-800 pt-16 hover:border-primary transition-colors"
                        >
                            <div className="order-2 lg:order-1">
                                <span className="text-primary text-sm font-bold uppercase tracking-widest mb-4 block">{project.category}</span>
                                <h3 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <div className="inline-block bg-white text-black px-6 py-3 font-black text-xl uppercase tracking-wider mb-8 transform -skew-x-12">
                                    <span className="block skew-x-12">{project.metric}</span>
                                </div>
                                <p className="text-gray-400 max-w-md mb-8 text-lg font-medium">
                                    Strategic overhaul resulting in market dominance and unprecedented velocity metrics.
                                </p>
                                <Link to={`/work/${project.title.toLowerCase().replace(/ /g, '-')}`} className="text-white font-bold uppercase tracking-widest border-b-2 border-primary pb-1 group-hover:text-primary transition-colors">
                                    Read Case Study
                                </Link>
                            </div>

                            <div className="order-1 lg:order-2 overflow-hidden border-2 border-gray-800 group-hover:border-primary transition-all relative">
                                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-24 md:hidden">
                    <button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest w-full">
                        View All Work
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
