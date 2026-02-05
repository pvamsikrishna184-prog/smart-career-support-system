import React, { useState } from 'react';
import { Card, Button, Input } from '../components/Shared';
import { Upload, Search, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import api from '../api';

const ResumeAnalyzer = () => {
    const [text, setText] = useState('');
    const [role, setRole] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleAnalyze = async () => {
        if (!text || !role) return;
        setLoading(true);
        try {
            const response = await api.post('/resume/analyze', {
                resume_text: text,
                target_role: role
            });
            setResult(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">AI Resume Analyzer</h1>
                <p className="text-muted text-lg">Compare your resume against specific job descriptions</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <Card className="p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Upload size={20} className="text-primary" /> Paste Resume Content
                        </h3>
                        <textarea
                            className="w-full bg-background border-2 border-transparent focus:border-primary/20 outline-none p-6 rounded-2xl min-h-[400px] text-sm transition-all resize-none"
                            placeholder="Copy and paste your resume text here..."
                            value={text}
                            onChange={e => setText(e.target.value)}
                        ></textarea>
                    </Card>

                    <Card className="p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Search size={20} className="text-primary" /> Target Job Role
                        </h3>
                        <Input
                            placeholder="e.g. Senior Frontend Developer"
                            value={role}
                            onChange={e => setRole(e.target.value)}
                        />
                        <Button
                            onClick={handleAnalyze}
                            disabled={loading || !text || !role}
                            className="w-full mt-6 py-4 text-lg"
                        >
                            {loading ? 'Analyzing with AI...' : 'Run Match Analysis'}
                        </Button>
                    </Card>
                </div>

                <div className="space-y-6">
                    {result ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
                            <Card className="p-8 text-center bg-white border-b-8 border-primary">
                                <p className="text-muted mb-2 uppercase tracking-widest text-xs font-bold">Match Score</p>
                                <h2 className="text-6xl font-bold text-primary mb-4">{result.match_percentage}%</h2>
                                <div className="w-full h-3 bg-background rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: `${result.match_percentage}%` }}></div>
                                </div>
                            </Card>

                            <Card className="p-8">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <AlertCircle size={20} className="text-red-500" /> Missing Skills
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {result.missing_skills?.map((skill, i) => (
                                        <span key={i} className="px-4 py-2 bg-red-50 text-red-600 rounded-xl font-medium text-sm border border-red-100 italic">
                                            - {skill}
                                        </span>
                                    ))}
                                </div>
                            </Card>

                            <Card className="p-8">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <Sparkles size={20} className="text-secondary" /> Suggestions
                                </h3>
                                <ul className="space-y-4">
                                    {result.suggestions?.map((s, i) => (
                                        <li key={i} className="flex gap-3 text-muted text-sm leading-relaxed">
                                            <CheckCircle size={18} className="text-secondary shrink-0 mt-0.5" />
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 border-4 border-dashed border-background rounded-[3rem]">
                            <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center text-muted mb-6">
                                <Activity size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-text/40 mb-2">Ready for Analysis</h3>
                            <p className="text-muted">Enter your resume and target role on the left to see results here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResumeAnalyzer;
