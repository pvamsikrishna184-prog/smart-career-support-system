import React from 'react';
import { Card, Button } from '../components/Shared';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Settings, Bell, Shield } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-1 space-y-6">
                    <Card className="p-10 text-center">
                        <div className="w-32 h-32 bg-primary/10 text-primary rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white shadow-soft">
                            <User size={64} />
                        </div>
                        <h2 className="text-2xl font-bold mb-1">Vamsi Krishna</h2>
                        <p className="text-muted text-sm mb-6 flex items-center justify-center gap-2">
                            <Mail size={14} /> {user?.email}
                        </p>
                        <Button variant="outline" className="w-full">Edit Profile</Button>
                    </Card>

                    <Card className="p-6">
                        <div className="space-y-4">
                            <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-background transition-colors text-left group">
                                <Settings size={20} className="text-muted group-hover:text-primary" />
                                <span className="font-semibold">Account Settings</span>
                            </button>
                            <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-background transition-colors text-left group">
                                <Bell size={20} className="text-muted group-hover:text-primary" />
                                <span className="font-semibold">Notifications</span>
                            </button>
                            <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-background transition-colors text-left group">
                                <Shield size={20} className="text-muted group-hover:text-primary" />
                                <span className="font-semibold">Privacy & Security</span>
                            </button>
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-2 space-y-10">
                    <Card className="p-10">
                        <h3 className="text-2xl font-bold mb-8">Career History</h3>
                        <div className="space-y-6">
                            {[
                                { title: 'Full Stack Dev Analysis', date: 'Feb 4, 2024', score: 82 },
                                { title: 'Data Analyst Role Analysis', date: 'Jan 28, 2024', score: 75 },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-background rounded-3xl group cursor-pointer hover:bg-white border-2 border-transparent hover:border-primary/20 transition-all">
                                    <div>
                                        <h4 className="font-bold text-lg">{item.title}</h4>
                                        <p className="text-muted text-sm">{item.date}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-primary font-bold text-2xl">{item.score}%</p>
                                        <p className="text-xs text-muted uppercase tracking-wider">Score</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-10">
                        <h3 className="text-2xl font-bold mb-8">Saved Careers</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {['Mobile Engineer', 'Cloud Architect', 'Cybersecurity Specialist'].map((role, i) => (
                                <div key={i} className="p-6 border-2 border-background rounded-3xl flex items-center justify-between hover:border-secondary/30 transition-colors">
                                    <span className="font-bold">{role}</span>
                                    <Button variant="ghost" className="p-2 text-xs">View Plans</Button>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Profile;
