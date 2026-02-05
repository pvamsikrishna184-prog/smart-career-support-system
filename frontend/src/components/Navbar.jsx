import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, CreditCard, LayoutDashboard, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-8 py-4 rounded-3xl shadow-soft border border-white/20 flex items-center gap-8 z-50 w-full max-w-4xl">
            <Link to="/" className="text-primary font-bold text-xl mr-4 flex items-center gap-2">
                <Briefcase size={24} />
                <span className="hidden sm:inline">SmartCareer</span>
            </Link>

            <div className="flex-1 flex items-center justify-center gap-6 text-text/80 font-medium">
                <Link to="/features" className="hover:text-primary transition-colors">Features</Link>
                {user && (
                    <>
                        <Link to="/dashboard" className="hover:text-primary transition-colors flex items-center gap-1">
                            <LayoutDashboard size={18} /> Dashboard
                        </Link>
                        <Link to="/resume-builder" className="hover:text-primary transition-colors">Builder</Link>
                        <Link to="/careers" className="hover:text-primary transition-colors">Careers</Link>
                    </>
                )}
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-4">
                        <Link to="/profile" className="p-2 bg-background rounded-full hover:bg-primary/10 transition-colors">
                            <User size={20} className="text-primary" />
                        </Link>
                        <button onClick={() => { logout(); navigate('/'); }} className="p-2 transition-colors hover:text-primary">
                            <LogOut size={20} />
                        </button>
                    </div>
                ) : (
                    <Link to="/auth" className="btn-primary py-2 px-6">
                        Get Started
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
