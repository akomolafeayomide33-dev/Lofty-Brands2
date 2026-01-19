import React from 'react';
import { Target, TrendingUp, Zap, BarChart2, Globe, Megaphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const services = [
    {
        icon: <BarChart2 size={36} />,
        title: "Growth Hacking",
        description: "Rapid experimentation across marketing channels to identify the most efficient ways to grow a business."
    },
    {
        icon: <Target size={36} />,
        title: "Precision Targeting",
        description: "Laser-focused audience segmentation ensuring your capital targets only high-intent prospects."
    },
    {
        icon: <Megaphone size={36} />,
        title: "Viral Campaigns",
        description: "Engineering social loops and content strategies that dominate feeds and capture attention."
    },
    {
        icon: <TrendingUp size={36} />,
        title: "Scale Optimization",
        description: "Systems and automation to handle exponential growth without breaking your operations."
    },
    {
        icon: <Zap size={36} />,
        title: "Brand Velocity",
        description: "Accelerating brand equity through high-frequency, high-impact digital touchpoints."
    },
    {
        icon: <Globe size={36} />,
        title: "Global Reach",
        description: "Cross-border market penetration strategies for ambitious brands going international."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-32 bg-white border-b border-black">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b-4 border-black pb-8">
                    <div>
                        <h2 className="text-5xl md:text-7xl font-black text-black uppercase tracking-tighter mb-4">
                            Our <span className="text-transparent text-stroke-black">Arsenal.</span>
                        </h2>
                    </div>
                    <div className="text-right">
                        <p className="text-xl font-bold text-black uppercase tracking-widest">
                            Tools for <span className="bg-primary text-white px-2">Dominance</span>
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group flex flex-col items-start"
                        >
                            <div className="mb-6 flex justify-between items-start w-full">
                                <div className="p-4 bg-black text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black shadow-[8px_8px_0px_0px_rgba(255,94,0,1)] group-hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                                    {service.icon}
                                </div>
                                <span className="text-4xl font-black text-gray-200 group-hover:text-black transition-colors">0{index + 1}</span>
                            </div>
                            <h3 className="text-2xl font-black mb-4 text-black uppercase tracking-tight group-hover:text-primary transition-colors">{service.title}</h3>
                            <p className="text-black font-medium leading-relaxed border-l-2 border-gray-200 pl-4 group-hover:border-black transition-colors mb-6">
                                {service.description}
                            </p>
                            <Link
                                to={`/services/${service.title.toLowerCase().replace(/ /g, '-')}`}
                                className="text-sm font-bold uppercase tracking-widest text-primary hover:text-black transition-colors flex items-center gap-2 mt-auto"
                            >
                                Explore Strategy <span className="text-lg">&rarr;</span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
