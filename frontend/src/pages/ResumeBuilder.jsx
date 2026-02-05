import React, { useState } from 'react';
import { Card, Button, Input } from '../components/Shared';
import { User, GraduationCap, Briefcase, Award, Send } from 'lucide-react';
import api from '../api';

const ResumeBuilder = () => {
    const [step, setStep] = useState(1);
    const [resumeData, setResumeData] = useState({
        personal: { name: '', email: '', phone: '' },
        education: { degree: '', university: '', year: '' },
        skills: '',
        experience: '',
        projects: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const steps = [
        { title: 'Personal', icon: User },
        { title: 'Education', icon: GraduationCap },
        { title: 'Skills', icon: Award },
        { title: 'Experience', icon: Briefcase },
    ];

    const handleNext = () => setStep(s => s + 1);
    const handlePrev = () => setStep(s => s - 1);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const text = `
        Name: ${resumeData.personal.name}
        Email: ${resumeData.personal.email}
        Education: ${resumeData.education.degree} at ${resumeData.education.university}
        Skills: ${resumeData.skills}
        Experience: ${resumeData.experience}
        Projects: ${resumeData.projects}
      `;

            // REAL PERSISTENCE: Save to DB
            await api.post('/resume/build', {
                resume_text: text,
                skills: resumeData.skills.split(',').map(s => s.trim()),
                projects: [resumeData.projects], // Simplified
                experience: resumeData.experience
            });

            // ANALYSIS
            const response = await api.post('/resume/analyze', {
                resume_text: text,
                target_role: 'Software Developer'
            });
            setResult(response.data);
            setStep(5);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Resume Builder</h1>
                <div className="flex justify-center items-center gap-4">
                    {steps.map((s, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step > i + 1 ? 'bg-secondary text-white' : step === i + 1 ? 'bg-primary text-white' : 'bg-white border-2 border-background'}`}>
                                {step > i + 1 ? '✓' : i + 1}
                            </div>
                            <span className={`hidden sm:inline font-medium ${step === i + 1 ? 'text-primary' : 'text-muted'}`}>{s.title}</span>
                            {i < steps.length - 1 && <div className="w-8 h-1 bg-background rounded-full"></div>}
                        </div>
                    ))}
                </div>
            </div>

            <Card className="p-10 min-h-[400px] flex flex-col">
                {step === 1 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6 text-primary">Personal Details</h2>
                        <Input label="Full Name" placeholder="John Doe" value={resumeData.personal.name} onChange={e => setResumeData({ ...resumeData, personal: { ...resumeData.personal, name: e.target.value } })} />
                        <Input label="Email" type="email" placeholder="john@example.com" value={resumeData.personal.email} onChange={e => setResumeData({ ...resumeData, personal: { ...resumeData.personal, email: e.target.value } })} />
                        <Input label="Phone" placeholder="+91 9876543210" value={resumeData.personal.phone} onChange={e => setResumeData({ ...resumeData, personal: { ...resumeData.personal, phone: e.target.value } })} />
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6 text-primary">Academic Background</h2>
                        <Input label="Degree" placeholder="B.Tech Computer Science" value={resumeData.education.degree} onChange={e => setResumeData({ ...resumeData, education: { ...resumeData.education, degree: e.target.value } })} />
                        <Input label="University" placeholder="IIT Bombay" value={resumeData.education.university} onChange={e => setResumeData({ ...resumeData, education: { ...resumeData.education, university: e.target.value } })} />
                        <Input label="Graduation Year" placeholder="2025" value={resumeData.education.year} onChange={e => setResumeData({ ...resumeData, education: { ...resumeData.education, year: e.target.value } })} />
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6 text-primary">Skills & Portfolios</h2>
                        <Input label="Skills (Comma separated)" placeholder="React, Node.js, Python..." value={resumeData.skills} onChange={e => setResumeData({ ...resumeData, skills: e.target.value })} />
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-text/80 ml-1">Notable Projects</label>
                            <textarea
                                className="bg-white border-2 border-background focus:border-primary/30 outline-none px-4 py-3 rounded-xl transition-all duration-300 min-h-[150px]"
                                placeholder="Summarize your key technical projects..."
                                value={resumeData.projects}
                                onChange={e => setResumeData({ ...resumeData, projects: e.target.value })}
                            ></textarea>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6 text-primary">Work & Experience</h2>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-text/80 ml-1">Describe your journey</label>
                            <textarea
                                className="bg-white border-2 border-background focus:border-primary/30 outline-none px-4 py-3 rounded-xl transition-all duration-300 min-h-[200px]"
                                placeholder="Internships, clubs, or part-time roles..."
                                value={resumeData.experience}
                                onChange={e => setResumeData({ ...resumeData, experience: e.target.value })}
                            ></textarea>
                        </div>
                    </div>
                )}

                {step === 5 && result && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-500">
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-secondary/20 text-secondary border-4 border-secondary/30 mb-4">
                                <span className="text-3xl font-bold">{result.match_percentage}%</span>
                            </div>
                            <h2 className="text-2xl font-bold">Profile 100% Persisted!</h2>
                            <p className="text-muted">Your data is saved to our secure database.</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 text-left">
                            <div className="bg-background/50 p-6 rounded-2xl">
                                <h4 className="font-bold mb-4 text-primary">Skills to Add</h4>
                                <ul className="list-disc list-inside text-muted text-sm">
                                    {result.missing_skills?.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                            <div className="bg-background/50 p-6 rounded-2xl">
                                <h4 className="font-bold mb-4 text-secondary">Expert Advice</h4>
                                <ul className="list-disc list-inside text-muted text-sm">
                                    {result.suggestions?.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button onClick={() => window.print()} variant="outline" className="flex-1">Export Resume</Button>
                            <Button onClick={() => setStep(1)} className="flex-1">Restart</Button>
                        </div>
                    </div>
                )}

                <div className="mt-auto pt-10 flex justify-between">
                    {step < 5 && step > 1 && (
                        <Button variant="ghost" onClick={handlePrev}>Back</Button>
                    )}
                    {step < 4 ? (
                        <Button className="ml-auto flex items-center gap-2" onClick={handleNext}>Next Step</Button>
                    ) : step === 4 ? (
                        <Button className="ml-auto" onClick={handleSubmit} disabled={loading}>
                            {loading ? 'Saving to Database...' : 'Finalize & Analyze'}
                        </Button>
                    ) : null}
                </div>
            </Card>
        </div>
    );
};

export default ResumeBuilder;
