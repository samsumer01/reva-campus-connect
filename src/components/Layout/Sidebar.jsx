import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ShoppingBag, Calendar, Users, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Sidebar = ({ isOpen, onClose }) => {
    const { user } = useApp();
    const location = useLocation();

    const menuItems = [
        { icon: Calendar, label: 'Events', path: '/events' },
        { icon: Users, label: 'Clubs', path: '/clubs' },
    ];

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 2000,
                        transition: 'opacity 0.3s ease'
                    }}
                />
            )}

            {/* Sidebar Panel */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '280px',
                height: '100%',
                background: 'var(--surface)',
                borderRight: '1px solid var(--glass-border)',
                zIndex: 2001,
                transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Header */}
                <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
                    <h2 className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Menu</h2>
                    <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
                        <X size={24} />
                    </button>
                </div>

                {/* User Info */}
                <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={user.avatar} alt="User" style={{ width: '48px', height: '48px', borderRadius: '50%' }} />
                    <div>
                        <div style={{ fontWeight: '600' }}>{user.name}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{user.handle}</div>
                    </div>
                </div>

                {/* Navigation Links */}
                <div style={{ flex: 1, padding: '1rem' }}>
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1rem',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: '0.5rem',
                                background: location.pathname === item.path ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                color: location.pathname === item.path ? 'var(--primary)' : 'var(--text-main)',
                                transition: 'background 0.2s'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </div>
                            <ChevronRight size={16} color="var(--text-muted)" />
                        </Link>
                    ))}
                </div>

                {/* Footer */}
                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)' }}>
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        color: 'var(--text-muted)',
                        width: '100%',
                        padding: '0.5rem'
                    }}>
                        <Settings size={20} />
                        <span>Settings</span>
                    </button>
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        color: 'var(--error)',
                        width: '100%',
                        padding: '0.5rem',
                        marginTop: '0.5rem'
                    }}>
                        <LogOut size={20} />
                        <span>Log Out</span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
