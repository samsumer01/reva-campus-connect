import React from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

const Events = () => {
    const { events } = useApp();

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '60px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Campus Events</h1>
                <p style={{ color: 'var(--text-muted)' }}>Don't miss out on what's happening.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {events.map(event => (
                    <Card key={event.id} style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '200px', position: 'relative' }}>
                            <img
                                src={event.image}
                                alt={event.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                background: 'rgba(0,0,0,0.7)',
                                backdropFilter: 'blur(4px)',
                                padding: '0.5rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{event.date.split(' ')[0]}</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{event.date.split(' ')[1].replace(',', '')}</div>
                            </div>
                        </div>

                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{event.title}</h2>
                                <p style={{ color: 'var(--primary)', fontWeight: '600' }}>Hosted by {event.organizer}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
                                    <Clock size={20} />
                                    <span>{event.time}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
                                    <MapPin size={20} />
                                    <span>{event.location}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
                                    <Users size={20} />
                                    <span>{event.attendees} Going</span>
                                </div>
                            </div>

                            <Button style={{ width: '100%' }}>RSVP Now</Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Events;
