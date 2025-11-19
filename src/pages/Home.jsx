import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Heart, MessageCircle, Share2, MoreHorizontal, Image as ImageIcon, X } from 'lucide-react';
import { storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const Home = () => {
    const { posts, addPost, user } = useApp();
    const [newPostContent, setNewPostContent] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const clearImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handlePostSubmit = async () => {
        if (!newPostContent.trim() && !imageFile) return;

        setIsUploading(true);
        let imageUrl = null;

        try {
            if (imageFile) {
                const storageRef = ref(storage, `posts/${Date.now()}_${imageFile.name}`);
                await uploadBytes(storageRef, imageFile);
                imageUrl = await getDownloadURL(storageRef);
            }

            await addPost({
                content: newPostContent,
                image: imageUrl,
                category: 'General'
            });

            setNewPostContent('');
            clearImage();
        } catch (error) {
            console.error("Error posting:", error);
            alert("Failed to post. Please try again.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '20px' }}>
            {/* Header */}
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Campus Feed</h1>
                    <p style={{ color: 'var(--text-muted)' }}>What's happening at Reva?</p>
                </div>
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'var(--surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <span style={{ fontSize: '1.2rem' }}>🔔</span>
                </div>
            </div>

            {/* Create Post */}
            <Card>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <img
                        src={user.avatar}
                        alt="User"
                        style={{ width: '48px', height: '48px', borderRadius: '50%' }}
                    />
                    <div style={{ flex: 1 }}>
                        <textarea
                            placeholder="Share something with the campus..."
                            value={newPostContent}
                            onChange={(e) => setNewPostContent(e.target.value)}
                            style={{
                                width: '100%',
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--text-main)',
                                fontSize: '1.1rem',
                                resize: 'none',
                                minHeight: '80px',
                                outline: 'none'
                            }}
                        />

                        {imagePreview && (
                            <div style={{ position: 'relative', marginTop: '1rem', width: 'fit-content' }}>
                                <img src={imagePreview} alt="Preview" style={{ maxHeight: '200px', borderRadius: 'var(--radius-md)' }} />
                                <button
                                    onClick={clearImage}
                                    style={{
                                        position: 'absolute',
                                        top: -10,
                                        right: -10,
                                        background: 'var(--surface)',
                                        borderRadius: '50%',
                                        padding: '0.25rem',
                                        color: 'var(--text-main)',
                                        border: '1px solid var(--border)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageSelect}
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                />
                                <Button
                                    variant="ghost"
                                    onClick={() => fileInputRef.current?.click()}
                                    style={{ padding: '0.5rem', color: imageFile ? 'var(--primary)' : 'inherit' }}
                                >
                                    <ImageIcon size={20} />
                                </Button>
                            </div>
                            <Button onClick={handlePostSubmit} disabled={isUploading} style={{ padding: '0.5rem 1.5rem' }}>
                                {isUploading ? 'Posting...' : 'Post'}
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Feed */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {posts.map(post => (
                    <Card key={post.id} style={{ padding: '0' }}>
                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <img
                                        src={post.author.avatar}
                                        alt={post.author.name}
                                        style={{ width: '40px', height: '40px', borderRadius: '50%' }}
                                    />
                                    <div>
                                        <h3 style={{ fontWeight: '600' }}>{post.author.name}</h3>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                            {post.author.handle} • {post.timestamp ? new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                                        </span>
                                    </div>
                                </div>
                                <MoreHorizontal size={20} color="var(--text-muted)" />
                            </div>

                            <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{post.content}</p>

                            {post.image && (
                                <div style={{ margin: '0 -1.5rem 1rem -1.5rem' }}>
                                    <img
                                        src={post.image}
                                        alt="Post content"
                                        style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }}
                                    />
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)' }}>
                                <div className="flex-center" style={{ gap: '0.5rem', cursor: 'pointer' }}>
                                    <Heart size={20} />
                                    <span>{post.likes}</span>
                                </div>
                                <div className="flex-center" style={{ gap: '0.5rem', cursor: 'pointer' }}>
                                    <MessageCircle size={20} />
                                    <span>{post.comments}</span>
                                </div>
                                <div className="flex-center" style={{ gap: '0.5rem', cursor: 'pointer' }}>
                                    <Share2 size={20} />
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Home;
