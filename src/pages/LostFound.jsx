import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Search, MapPin, Calendar } from 'lucide-react';

const LostFound = () => {
    const { lostItems, setLostItems, user } = useApp();
    const [activeTab, setActiveTab] = useState('lost'); // 'lost' or 'found'

    // Mock data if empty
    if (lostItems.length === 0) {
        // This would normally be handled in context init, but adding here for visual population if context is empty
    }

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '20px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Lost & Found</h1>
                <p style={{ color: 'var(--text-muted)' }}>Report lost items or help others find theirs.</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <Button
                    variant={activeTab === 'lost' ? 'primary' : 'secondary'}
                    onClick={() => setActiveTab('lost')}
                    style={{ flex: 1 }}
                >
                    Lost Items
                </Button>
                <Button
                    variant={activeTab === 'found' ? 'primary' : 'secondary'}
                    onClick={() => setActiveTab('found')}
                    style={{ flex: 1 }}
                >
                    Found Items
                </Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
                {/* Placeholder for "Add New" */}
                <Card style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '200px',
                    cursor: 'pointer',
                    border: '2px dashed var(--border)',
                    background: 'transparent'
                }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: 'var(--surface)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1rem'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>+</span>
                    </div>
                    <span style={{ fontWeight: '600' }}>Report {activeTab === 'lost' ? 'Lost' : 'Found'}</span>
                </Card>

                {/* Mock Items */}
                {[1, 2, 3].map(i => (
                    <Card key={i} style={{ padding: '0', overflow: 'hidden' }}>
                        <div style={{ height: '120px', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '3rem' }}>🎒</span>
                        </div>
                        <div style={{ padding: '1rem' }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Blue Backpack</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                                <MapPin size={12} />
                                <span>Library</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                <Calendar size={12} />
                                <span>Today, 10 AM</span>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default LostFound;
