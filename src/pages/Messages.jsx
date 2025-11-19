import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Send, ArrowLeft, MoreVertical } from 'lucide-react';

const Messages = () => {
    const { messages, sendMessage, user } = useApp();
    const [activeChatId, setActiveChatId] = useState(null);
    const [newMessage, setNewMessage] = useState('');

    const activeChat = messages.find(m => m.id === activeChatId);

    const handleSend = (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeChatId) return;
        sendMessage(activeChatId, newMessage);
        setNewMessage('');
    };

    if (activeChatId) {
        return (
            <div className="container" style={{ paddingBottom: '100px', paddingTop: '20px', height: '90vh', display: 'flex', flexDirection: 'column' }}>
                {/* Chat Header */}
                <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <Button variant="ghost" onClick={() => setActiveChatId(null)} style={{ padding: '0.5rem' }}>
                        <ArrowLeft size={24} />
                    </Button>
                    <img src={activeChat.contact.avatar} alt={activeChat.contact.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                    <div style={{ flex: 1 }}>
                        <h3 style={{ fontWeight: '600' }}>{activeChat.contact.name}</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Online</span>
                    </div>
                    <MoreVertical size={20} color="var(--text-muted)" />
                </div>

                {/* Chat History */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {activeChat.history.map(msg => (
                        <div
                            key={msg.id}
                            style={{
                                alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                                maxWidth: '70%',
                                background: msg.sender === 'me' ? 'var(--primary)' : 'var(--surface)',
                                color: msg.sender === 'me' ? 'white' : 'var(--text-main)',
                                padding: '0.75rem 1rem',
                                borderRadius: '1rem',
                                borderBottomRightRadius: msg.sender === 'me' ? '0' : '1rem',
                                borderBottomLeftRadius: msg.sender === 'me' ? '1rem' : '0'
                            }}
                        >
                            <p>{msg.text}</p>
                            <span style={{ fontSize: '0.7rem', opacity: 0.7, display: 'block', textAlign: 'right', marginTop: '0.25rem' }}>{msg.time}</span>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem', padding: '1rem 0' }}>
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid var(--border)',
                            background: 'var(--surface)',
                            color: 'white',
                            outline: 'none'
                        }}
                    />
                    <Button type="submit" style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0 }}>
                        <Send size={20} />
                    </Button>
                </form>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '60px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Messages</h1>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {messages.map(chat => (
                    <Card
                        key={chat.id}
                        onClick={() => setActiveChatId(chat.id)}
                        style={{
                            padding: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            cursor: 'pointer',
                            transition: 'transform 0.2s',
                            borderLeft: chat.unread > 0 ? '4px solid var(--primary)' : 'none'
                        }}
                    >
                        <div style={{ position: 'relative' }}>
                            <img src={chat.contact.avatar} alt={chat.contact.name} style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
                            {chat.unread > 0 && (
                                <div style={{
                                    position: 'absolute',
                                    top: -5,
                                    right: -5,
                                    background: 'var(--secondary)',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    width: '20px',
                                    height: '20px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {chat.unread}
                                </div>
                            )}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                <h3 style={{ fontWeight: '600' }}>{chat.contact.name}</h3>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    {new Date(chat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <p style={{ color: chat.unread > 0 ? 'var(--text-main)' : 'var(--text-muted)', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {chat.lastMessage}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Messages;
