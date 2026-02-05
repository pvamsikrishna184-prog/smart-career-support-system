import React, { useState } from 'react';
import { Card, Button, Input } from '../components/Shared';
import { Target, TrendingUp, Info, Bookmark, ExternalLink } from 'lucide-react';
import api from '../api';

const CareerPages = () => {
    const [activeTab, setActiveTab] = useState('recommend'); // 'recommend' or 'readiness'
    const [profile, setProfile] = useState({ education: '', skills: [], interests: [] });
    const [loading, setLoading] = useState(false);
    const [recs, setRecs] = useState([]);
    const [readiness, setReadiness] = useState(null);

    const handleGetRecs = async () => {
        setLoading(true);
        try {
            const response = await api.post('/career/recommend', {
                education: profile.education,
                skills: profile.skills.split(',').map(s => s.trim()),
                interests: profile.interests.split(',').map(s => s.trim())
            });
            setRecs(response.data.careers || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckReadiness = async () => {
        setLoading(true);
        try {
            const response = await api.post('/career/readiness', {
                skills: ['React', 'Python'], // Mock data
                projects: ['E-commerce App'],
                internships: [],
                certifications: [],
                resume_completeness: 80
            });
            setReadiness(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
            {/* Tabs */}
            <div className="flex justify-center mb-12">
                <div className="bg-white p-2 rounded-2xl shadow-soft flex gap-2">
                    <button
                        onClick={() => setActiveTab('recommend')}
                        className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'recommend' ? 'bg-primary text-white shadow-soft' : 'text-muted hover:bg-background'}`}
                    >
                        Career Recommendations
                    </button>
                    <button
                        onClick={() => setActiveTab('readiness')}
                        className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'readiness' ? 'bg-primary text-white shadow-soft' : 'text-muted hover:bg-background'}`}
                    >
                        Career Readiness
                    </button>
                </div>
            </div>

            {activeTab === 'recommend' ? (
                <div className="space-y-12">
                    <Card className="p-10">
                        <h2 className="text-3xl font-bold mb-8 text-center">Fuel Your Future</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <Input
                                label="Education"
                                placeholder="e.g. B.Tech Computer Science"
                                value={profile.education}
                                onChange={e => setProfile({ ...profile, education: e.target.value })}
                            />
                            <Input
                                label="Technical Skills"
                                placeholder="React, Java, SQL..."
                                value={profile.skills}
                                onChange={e => setProfile({ ...profile, skills: e.target.value })}
                            />
                            <Input
                                label="Interests"
                                placeholder="Fintech, Gaming, Frontend..."
                                value={profile.interests}
                                onChange={e => setProfile({ ...profile, interests: e.target.value })}
                            />
                        </div>
                        <Button onClick={handleGetRecs} disabled={loading} className="mt-8 w-full py-4">
                            {loading ? 'Finding Best Fits...' : 'Discover Career Paths'}
                        </Button>
                    </Card>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recs.map((career, i) => (
                            <Card key={i} className="p-8 flex flex-col hover:-translate-y-2 transition-transform h-full">
                                <div className="bg-secondary/10 text-secondary font-bold px-4 py-2 rounded-full text-xs self-start mb-6">
                                    {career.match}% Match
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{career.role}</h3>
                                <p className="text-muted text-sm mb-6 flex-1 line-clamp-4">{career.reason}</p>

                                <div className="space-y-3 mb-8">
                                    <p className="text-xs font-bold text-text/40 uppercase">Required Skills</p>
                                    <div className="flex flex-wrap gap-2">
                                        {career.required_skills?.map((s, j) => (
                                            <span key={j} className="px-3 py-1 bg-background rounded-lg text-xs font-medium">{s}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-background flex items-center justify-between">
                                    <span className="font-bold text-primary">{career.salary_range}</span>
                                    <div className="flex gap-2">
                                        <button className="p-2 text-muted hover:text-primary transition-colors"><Bookmark size={20} /></button>
                                        <button className="p-2 text-muted hover:text-primary transition-colors"><ExternalLink size={20} /></button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="grid lg:grid-cols-5 gap-10">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="p-8">
                            <h3 className="text-2xl font-bold mb-6">Calculate Status</h3>
                            <p className="text-muted mb-8 leading-relaxed">
                                We'll evaluate your profile based on weights: Skills (30%), Projects (25%), Internships (20%), and more.
                            </p>
                            <Button onClick={handleCheckReadiness} disabled={loading} className="w-full py-4">
                                {loading ? 'Crunching Numbers...' : 'Update My Score'}
                            </Button>
                        </Card>

                        {readiness && (
                            <Card className="p-8 border-l-8 border-secondary">
                                <h4 className="font-bold flex items-center gap-2 mb-4 text-secondary">
                                    <Info size={18} /> Recommendations
                                </h4>
                                <ul className="space-y-3 text-sm text-muted">
                                    {readiness.recommendations?.map((r, i) => <li key={i}>• {r}</li>)}
                                </ul>
                            </Card>
                        )}
                    </div>

                    <div className="lg:col-span-3">
                        {readiness ? (
                            <Card className="p-10 space-y-10">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <h3 className="text-4xl font-bold text-primary">{readiness.overall}%</h3>
                                        <p className="text-muted font-bold text-sm tracking-widest uppercase mt-1">Overall Readiness</p>
                                    </div>
                                    <TrendingUp className="text-primary" size={48} />
                                </div>

                                <div className="space-y-8">
                                    {Object.entries(readiness.breakdown || {}).map(([key, val], i) => (
                                        <div key={i}>
                                            <div className="flex justify-between text-sm font-bold mb-2">
                                                <span className="capitalize">{key}</span>
                                                <span className="text-primary">{Math.round(val)}%</span>
                                            </div>
                                            <div className="w-full h-3 bg-background rounded-full overflow-hidden">
                                                <div className="h-full bg-primary" style={{ width: `${val * 3}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center p-20 border-4 border-dashed border-background rounded-[3rem] text-center">
                                <Target size={64} className="text-muted mb-6 opacity-20" />
                                <h3 className="text-2xl font-bold text-text/30">No Score Yet</h3>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CareerPages;
