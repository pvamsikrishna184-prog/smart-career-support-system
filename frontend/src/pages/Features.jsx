import React from 'react';
import { Card, Button } from '../components/Shared';
import { Link } from 'react-router-dom';
import { Zap, Target, Sparkles, MessageSquare, BookOpen, ArrowRight } from 'lucide-react';

const Features = () => {
    const features = [
        { title: 'Resume Scoring', desc: 'Instantly view your resume score with AI feedback on missing skills.', icon: Zap, color: 'bg-primary/10 text-primary' },
        { title: 'Career Readiness', desc: 'Detailed breakdown of your professional readiness across 5 categories.', icon: Target, color: 'bg-secondary/20 text-secondary' },
        { title: 'Recommendations', desc: 'AI-powered suggestions for career paths that fit your DNA.', icon: Sparkles, color: 'bg-blue-100 text-blue-500' },
        { title: 'Interview Prep', desc: 'Coming Soon: Generated questions based on your specific profile.', icon: MessageSquare, color: 'bg-purple-100 text-purple-500' },
        { title: 'Learning Roadmap', desc: 'Coming Soon: Curated path to acquire missing skills for your dream job.', icon: BookOpen, color: 'bg-orange-100 text-orange-500' },
    ];

    return (
        <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
            <div className="text-center mb-20 max-w-3xl mx-auto">
                <h1 className="text-5xl font-bold mb-6 italic">Next-Gen Tools for Your Journey</h1>
                <p className="text-xl text-muted">We combine human expertise with the power of LLMs to give you a competitive edge in the job market.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((f, i) => (
                    <Card key={i} className="p-10 group hover:-translate-y-2">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${f.color}`}>
                            <f.icon size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                        <p className="text-muted leading-relaxed mb-6 flex-1">{f.desc}</p>
                        {f.title !== 'Interview Prep' && f.title !== 'Learning Roadmap' && (
                            <Link to="/auth" className="flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all">
                                Try it now <ArrowRight size={18} />
                            </Link>
                        )}
                    </Card>
                ))}
            </div>

            <div className="mt-24 p-12 bg-primary rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-lift overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                <div className="z-10 text-center md:text-left">
                    <h2 className="text-3xl font-bold mb-2">Ready to level up?</h2>
                    <p className="opacity-90">Join 500+ students planning their careers today.</p>
                </div>
                <Link to="/auth" className="z-10">
                    <button className="bg-white text-primary px-10 py-5 rounded-3xl font-bold text-lg hover:scale-105 transition-transform">Get Started for Free</button>
                </Link>
            </div>
        </div>
    );
};

export default Features;
