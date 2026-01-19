import React from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const ServiceDetail = () => {
    const { slug } = useParams();
    const { openModal } = useModal();

    // In a real app, fetch data based on slug. Static for demo.
    const title = slug ? slug.replace(/-/g, ' ') : "Service Detail";

    return (
        <section className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-16">
                    <div className="inline-block py-2 px-4 bg-primary/10 text-primary font-bold uppercase tracking-widest text-xs mb-6">
                        Service Deep Dive
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black text-black uppercase tracking-tighter mb-8 break-words">
                        {title}
                    </h1>
                    <p className="text-2xl font-bold text-gray-500 max-w-3xl leading-tight">
                        Comprehensive execution strategies designed to dominate your market segment and maximize return on ad spend.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8">
                        <h3 className="text-3xl font-black text-black uppercase mb-6">The Methodology</h3>
                        <div className="prose prose-lg text-gray-600 font-medium mb-12">
                            <p className="mb-6">
                                We don't rely on guesswork. Our approach to {title} starts with a deep audit of your current performance metrics, followed by a competitor landscape analysis.
                            </p>
                            <p>
                                Next, we deploy rapid-test frameworks to identify high-leverage opportunities. Whether it's paid acquisition, organic search, or viral content loops, we double down on what works and cut what doesn't.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 border-l-4 border-primary mb-12">
                            <h4 className="text-xl font-black text-black uppercase mb-4">Key Deliverables</h4>
                            <ul className="space-y-3">
                                {["Comprehensive Audit", "Strategy Roadmap", "Execution & Optimization", "Monthly ROI Reporting"].map(item => (
                                    <li key={item} className="flex items-center gap-3 font-bold text-black">
                                        <CheckCircle size={20} className="text-primary" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="bg-black text-white p-8 sticky top-32 shadow-[12px_12px_0px_0px_rgba(255,94,0,1)]">
                            <h4 className="text-2xl font-black uppercase mb-6">Ready to Scale?</h4>
                            <p className="text-gray-400 mb-8 font-medium">
                                Slots for our {title} program are limited. Secure your audit today.
                            </p>
                            <button onClick={openModal} className="w-full py-4 bg-primary text-white font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors flex justify-center items-center gap-2">
                                Get Started <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceDetail;
