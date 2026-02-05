import React from 'react';

export const Button = ({ children, onClick, type = "button", variant = "primary", className = "", ...props }) => {
    const variants = {
        primary: "bg-primary text-white hover:bg-opacity-90 shadow-soft hover:shadow-lift",
        secondary: "bg-secondary text-text hover:bg-opacity-90 shadow-soft hover:shadow-lift",
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
        ghost: "text-primary hover:bg-primary/10"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-2xl p-6 shadow-soft hover:shadow-lift transition-all duration-300 ${className}`}>
        {children}
    </div>
);

export const Input = ({ label, error, ...props }) => (
    <div className="flex flex-col gap-2 w-full">
        {label && <label className="text-sm font-semibold text-text/80 ml-1">{label}</label>}
        <input
            {...props}
            className={`bg-white border-2 border-background focus:border-primary/30 outline-none px-4 py-3 rounded-xl transition-all duration-300 ${error ? 'border-red-400' : ''}`}
        />
        {error && <span className="text-xs text-red-500 ml-1">{error}</span>}
    </div>
);
