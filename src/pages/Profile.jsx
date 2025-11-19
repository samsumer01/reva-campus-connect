import React from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Settings, LogOut } from 'lucide-react';

const Profile = () => {
    const { user } = useApp();

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '20px' }}>
            <Card style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    margin: '0 auto 1.5rem',
                    padding: '4px',
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))'
                }}>
                    <img
                        src={user.avatar}
                        alt="Profile"
                        style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--background)' }}
                    />
                </div>

                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{user.name}</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{user.handle}</p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ background: 'var(--surface)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem' }}>
                        {user.department}
                    </div>
                    <div style={{ background: 'var(--surface)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem' }}>
                        {user.year}
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>12</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Posts</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)' }}>48</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Connections</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>5</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Rides</div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <Button variant="secondary" style={{ gap: '0.5rem' }}>
                        <Settings size={18} />
                        Edit Profile
                    </Button>
                    <Button variant="ghost" style={{ color: 'var(--error)' }}>
                        <LogOut size={18} />
                    </Button>
                </div>
            </Card>

            <h3 style={{ marginBottom: '1rem', marginLeft: '0.5rem' }}>Recent Activity</h3>
            {/* Placeholder for activity */}
            <Card>
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No recent activity</p>
            </Card>
        </div>
    );
};

export default Profile;
