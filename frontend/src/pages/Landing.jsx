import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '../components/Shared';
import { Sparkles, Target, Zap } from 'lucide-react';

const Landing = () => {
    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            {/* Hero Section */}
            <div className="flex flex-col lg:flex-row items-center gap-12 mb-32">
                <div className="flex-1 space-y-8 text-center lg:text-left">
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                        Accelerate Your <span className="text-primary">Career</span> with AI
                    </h1>
                    <p className="text-xl text-muted max-w-xl mx-auto lg:mx-0">
                        A complete career support system designed for students and modern professionals.
                        Evaluate, build, and optimize your path with industry-leading AI tools.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                        <Link to="/auth">
                            <Button className="text-lg px-10 py-4">Start Improving Now</Button>
                        </Link>
                        <Link to="/features">
                            <Button variant="ghost" className="text-lg">Explore Features</Button>
                        </Link>
                    </div>
                </div>
                <div className="flex-1 relative">
                    <div className="w-full h-[400px] bg-secondary/30 rounded-[3rem] transform rotate-3 absolute inset-0 -z-10"></div>
                    <Card className="aspect-video flex items-center justify-center overflow-hidden p-0 rounded-[2.5rem] bg-white border-8 border-white/50 shadow-soft">
                        <div className="text-center p-8">
                            <Sparkles size={64} className="text-primary mx-auto mb-4 animate-pulse" />
                            <h3 className="text-2xl font-bold">Smart Analysis</h3>
                            <p className="text-muted">Personalized recommendations in seconds</p>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Feature Preview */}
            <div className="grid md:grid-cols-3 gap-8">
                <Card className="p-8 group">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Zap size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Resume Scoring</h3>
                    <p className="text-muted">Get instant ATS-based feedback and suggestions for your resume.</p>
                </Card>
                <Card className="p-8 group">
                    <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                        <Target size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Readiness Scores</h3>
                    <p className="text-muted">Quantify your preparedness for your target roles with detailed breakdowns.</p>
                </Card>
                <Card className="p-8 group">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Sparkles size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">AI Recommendations</h3>
                    <p className="text-muted">Discover the best career paths based on your unique skills and interests.</p>
                </Card>
            </div>
        </div>
    );
};

export default Landing;
