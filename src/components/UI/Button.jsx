import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', style = {} }) => {
    const baseStyle = {
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        ...style
    };

    const variants = {
        primary: {
            background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
            color: 'white',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
        },
        secondary: {
            background: 'var(--surface)',
            color: 'var(--text-main)',
            border: '1px solid var(--border)'
        },
        ghost: {
            background: 'transparent',
            color: 'var(--text-muted)'
        }
    };

    return (
        <button
            onClick={onClick}
            className={className}
            style={{ ...baseStyle, ...variants[variant] }}
        >
            {children}
        </button>
    );
};

export default Button;
