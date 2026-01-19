import React from 'react';
import { motion } from 'framer-motion';

const logos = [
    { name: "Acme Corp", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/2560px-Google_2015_logo.svg.png" },
    { name: "Quantum", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png" },
    { name: "Echo", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png" },
    { name: "Nebula", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png" },
    { name: "Vertex", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1667px-Apple_logo_black.svg.png" },
    { name: "Cyber", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png" },
];

const LogoTicker = () => {
    return (
        <section className="py-12 bg-white border-b border-black overflow-hidden">
            <div className="container mx-auto px-6 mb-8 text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Trusted by Industry Leaders</p>
            </div>

            <div className="flex overflow-hidden relative">
                <motion.div
                    className="flex gap-16 items-center min-w-max px-8"
                    animate={{ x: "-50%" }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                    {[...logos, ...logos, ...logos].map((logo, index) => (
                        <div key={index} className="h-12 w-32 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer opacity-60 hover:opacity-100">
                            <img src={logo.url} alt={logo.name} className="max-h-full max-w-full object-contain" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default LogoTicker;
