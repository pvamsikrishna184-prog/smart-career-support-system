import React, { useEffect, useState } from 'react';
import { Card, Button } from '../components/Shared';
import { Link } from 'react-router-dom';
import { TrendingUp, FileText, Briefcase, Activity } from 'lucide-react';
import api from '../api';

const Dashboard = () => {
    const [stats, setStats] = useState({ readiness_score: 0, resumes: 0, skills: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/career/stats');
                setStats(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Readiness Score', value: `${Math.round(stats.readiness_score)}/100`, icon: TrendingUp, color: 'text-primary' },
        { label: 'Resumes Built', value: stats.resumes, icon: FileText, color: 'text-secondary' },
        { label: 'Skills Identified', value: stats.skills, icon: Briefcase, color: 'text-blue-500' },
    ];

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Hello, Future Leader!</h1>
                    <p className="text-muted text-lg">Here's your real-time career progress</p>
                </div>
                <Link to="/resume-builder">
                    <Button>Build New Resume</Button>
                </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
                {statCards.map((stat, i) => (
                    <Card key={i} className="flex items-center gap-6">
                        <div className={`w-16 h-16 rounded-2xl bg-background flex items-center justify-center ${stat.color}`}>
                            <stat.icon size={32} />
                        </div>
                        <div>
                            <p className="text-muted font-medium">{stat.label}</p>
                            <h3 className="text-3xl font-bold">{stat.value}</h3>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
                <Card className="p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold flex items-center gap-2">
                            <Activity className="text-primary" /> Recent Recommendations
                        </h3>
                        <Link to="/careers" className="text-primary font-bold hover:underline">View All</Link>
                    </div>
                    <div className="space-y-6">
                        {[
                            { role: 'Backend Developer', match: 85 },
                            { role: 'Product Manager', match: 72 },
                        ].map((career, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-background rounded-2xl">
                                <div>
                                    <h4 className="font-bold text-lg">{career.role}</h4>
                                    <p className="text-sm text-muted">Analysis Match</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-bold text-primary">{career.match}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-8">
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                        <FileText className="text-primary" /> Quick Actions
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Link to="/resume-analyzer" className="p-6 bg-background rounded-3xl text-center hover:bg-primary/10 transition-colors">
                            <p className="font-bold text-primary">Analyze</p>
                            <p className="text-xs text-muted">Ats Match</p>
                        </Link>
                        <Link to="/careers" className="p-6 bg-background rounded-3xl text-center hover:bg-secondary/10 transition-colors">
                            <p className="font-bold text-secondary">Roadmap</p>
                            <p className="text-xs text-muted">Skills Gap</p>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
