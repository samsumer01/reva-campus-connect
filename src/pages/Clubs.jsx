import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Users, Edit3 } from 'lucide-react';

const Clubs = () => {
    const { clubs, addClubPost } = useApp();
    const [postingClubId, setPostingClubId] = useState(null);
    const [updateContent, setUpdateContent] = useState('');

    const handlePostUpdate = (clubId) => {
        if (!updateContent.trim()) return;
        addClubPost(clubId, updateContent);
        setUpdateContent('');
        setPostingClubId(null);
    };

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '60px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Student Clubs</h1>
                <p style={{ color: 'var(--text-muted)' }}>Find your community and passion.</p>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {clubs.map(club => (
                    <Card key={club.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ width: '80px', height: '80px', flexShrink: 0, borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                <img
                                    src={club.image}
                                    alt={club.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>

                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{club.name}</h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{club.description}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                    <Users size={16} />
                                    <span>{club.members} Members</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <Button variant="secondary" style={{ fontSize: '0.8rem', padding: '0.5rem' }}>Join</Button>
                                <Button
                                    variant="ghost"
                                    onClick={() => setPostingClubId(postingClubId === club.id ? null : club.id)}
                                    style={{ fontSize: '0.8rem', padding: '0.5rem', color: 'var(--primary)' }}
                                >
                                    <Edit3 size={16} />
                                </Button>
                            </div>
                        </div>

                        {/* Post Update Section (Mock Admin) */}
                        {postingClubId === club.id && (
                            <div style={{ background: 'var(--surface)', padding: '1rem', borderRadius: 'var(--radius-md)', marginTop: '0.5rem' }}>
                                <textarea
                                    placeholder={`Post an update for ${club.name}...`}
                                    value={updateContent}
                                    onChange={(e) => setUpdateContent(e.target.value)}
                                    style={{
                                        width: '100%',
                                        background: 'transparent',
                                        border: '1px solid var(--border)',
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'white',
                                        padding: '0.5rem',
                                        marginBottom: '0.5rem',
                                        minHeight: '60px'
                                    }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                    <Button variant="ghost" onClick={() => setPostingClubId(null)} style={{ fontSize: '0.8rem' }}>Cancel</Button>
                                    <Button onClick={() => handlePostUpdate(club.id)} style={{ fontSize: '0.8rem' }}>Post Update</Button>
                                </div>
                            </div>
                        )}

                        {/* Recent Updates */}
                        {club.posts && club.posts.length > 0 && (
                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Recent Updates</h4>
                                {club.posts.map(post => (
                                    <div key={post.id} style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 'bold', marginRight: '0.5rem' }}>•</span>
                                        {post.content}
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                                            {new Date(post.timestamp).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Clubs;
