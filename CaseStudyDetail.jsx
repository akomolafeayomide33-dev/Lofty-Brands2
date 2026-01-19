import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowUpRight, BarChart2, Target, Zap } from 'lucide-react';

const CaseStudyDetail = () => {
    const { slug } = useParams();
    const title = slug ? slug.replace(/-/g, ' ') : "Case Study";

    return (
        <section className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="border-b border-black pb-12 mb-16">
                    <span className="text-primary font-bold tracking-widest uppercase mb-4 block">Case Study</span>
                    <h1 className="text-5xl md:text-8xl font-black text-black uppercase tracking-tighter mb-8 leading-[0.9]">
                        {title}
                    </h1>
                    <div className="flex flex-wrap gap-4">
                        {["SaaS", "Growth", "Series B"].map(tag => (
                            <span key={tag} className="px-4 py-2 border-2 border-black font-bold uppercase text-xs hover:bg-black hover:text-white transition-colors">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Metrics Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {[
                        { label: "Revenue Growth", value: "+300%", icon: <TrendingUp size={32} /> },
                        { label: "CAC Reduction", value: "-45%", icon: <Target size={32} /> },
                        { label: "Timeframe", value: "6 Months", icon: <Zap size={32} /> }
                    ].map((stat, i) => (
                        <div key={i} className="p-8 bg-surface border-l-4 border-primary">
                            <div className="text-primary mb-4">{stat.icon}</div>
                            <div className="text-5xl font-black text-black mb-2">{stat.value}</div>
                            <div className="text-sm font-bold uppercase tracking-widest text-gray-500">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8 prose prose-xl prose-headings:font-black prose-headings:uppercase prose-p:font-medium text-gray-800">
                        <h3>The Problem</h3>
                        <p>
                            The client was experiencing stagnating growth despite increasing ad spend. Their existing funnel was leaky, and conversion rates had plateaued at 1.2%. They needed a radical overhaul to secure their next round of funding.
                        </p>

                        <h3>The Solution</h3>
                        <p>
                            We implemented a full-stack growth engine. This included:
                        </p>
                        <ul>
                            <li>Restructuring the paid acquisition strategy to focus on high-LTV cohorts.</li>
                            <li>Deploying a new landing page system with dynamic content personalization.</li>
                            <li>Implementing an aggressive email retargeting loop.</li>
                        </ul>

                        <h3>The Result</h3>
                        <p>
                            Within 90 days, we tripled the monthly recurring revenue (MRR) while cutting customer acquisition costs by nearly half. The client successfully closed their Series B round at a $150M valuation.
                        </p>
                    </div>

                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-black p-8 text-white">
                            <h4 className="text-xl font-bold uppercase mb-4">Client feedback</h4>
                            <p className="italic text-gray-300 mb-6">"Lofty Brands didn't just meet our expectations, they shattered them. Truly a partner in growth."</p>
                            <p className="font-bold text-primary uppercase text-sm">- CEO, TechCo</p>
                        </div>

                        <div className="border-2 border-black p-8 text-center">
                            <h4 className="text-xl font-black uppercase mb-4">See Previous</h4>
                            <a href="#" className="inline-flex items-center gap-2 font-bold hover:text-primary transition-colors">
                                View Project <ArrowUpRight size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Start: Helper component for icon (fix missing dependency in snippet)
const TrendingUp = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);
// End Helper

export default CaseStudyDetail;
