import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Car, Search, User, Bell, PlusSquare, Menu, MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from './Sidebar';

const Navbar = () => {
    const location = useLocation();
    const { user, messages } = useApp();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const unreadCount = messages.reduce((acc, msg) => acc + msg.unread, 0);

    const isActive = (path) => location.pathname === path;

    return (
        <>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Top Bar for Mobile/Sidebar Trigger */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                padding: '1rem',
                zIndex: 1000,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.9), transparent)',
                pointerEvents: 'none' // Let clicks pass through to content except buttons
            }}>
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    style={{
                        pointerEvents: 'auto',
                        background: 'var(--surface-transparent)',
                        backdropFilter: 'blur(8px)',
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-main)',
                        boxShadow: 'var(--glass-shadow)'
                    }}
                >
                    <Menu size={24} />
                </button>

                <div style={{ pointerEvents: 'auto' }}>
                    <Link to="/messages" style={{ position: 'relative', display: 'block' }}>
                        <div style={{
                            background: 'var(--surface-transparent)',
                            backdropFilter: 'blur(8px)',
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--text-main)',
                            boxShadow: 'var(--glass-shadow)'
                        }}>
                            <MessageCircle size={24} />
                        </div>
                        {unreadCount > 0 && (
                            <div style={{
                                position: 'absolute',
                                top: -5,
                                right: -5,
                                background: 'var(--secondary)',
                                color: 'white',
                                fontSize: '0.7rem',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {unreadCount}
                            </div>
                        )}
                    </Link>
                </div>
            </div>

            <nav className="glass-panel" style={{
                position: 'fixed',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: '600px',
                zIndex: 1000,
                padding: '0.75rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" style={{ color: isActive('/') ? 'var(--primary)' : 'var(--text-muted)' }}>
                    <Home size={24} />
                </Link>
                <Link to="/ride-share" style={{ color: isActive('/ride-share') ? 'var(--primary)' : 'var(--text-muted)' }}>
                    <Car size={24} />
                </Link>

                <div style={{
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '-24px',
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
                    cursor: 'pointer'
                }}>
                    <PlusSquare size={24} color="white" />
                </div>

                <Link to="/lost-found" style={{ color: isActive('/lost-found') ? 'var(--primary)' : 'var(--text-muted)' }}>
                    <Search size={24} />
                </Link>
                <Link to="/profile" style={{ color: isActive('/profile') ? 'var(--primary)' : 'var(--text-muted)' }}>
                    <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: isActive('/profile') ? '2px solid var(--primary)' : 'none'
                    }}>
                        <img src={user.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                </Link>
            </nav>
        </>
    );
};

export default Navbar;
