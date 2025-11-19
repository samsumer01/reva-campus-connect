import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { MapPin, Clock, Users, Car } from 'lucide-react';

const RideShare = () => {
    const { rides, addRide, user } = useApp();
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        destination: '',
        time: '',
        seats: 1,
        vehicle: 'Car'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addRide(formData);
        setShowForm(false);
        setFormData({ destination: '', time: '', seats: 1, vehicle: 'Car' });
    };

    return (
        <div className="container" style={{ paddingBottom: '100px', paddingTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Ride Share</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Find a ride or offer one.</p>
                </div>
                <Button onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : 'Offer Ride'}
                </Button>
            </div>

            {showForm && (
                <Card>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>Offer a Ride</h3>
                        <input
                            type="text"
                            placeholder="Destination (e.g., Majestic, Hebbal)"
                            value={formData.destination}
                            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--surface)', color: 'white' }}
                            required
                        />
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input
                                type="time"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--surface)', color: 'white' }}
                                required
                            />
                            <input
                                type="number"
                                min="1"
                                max="6"
                                value={formData.seats}
                                onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                                style={{ width: '80px', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--surface)', color: 'white' }}
                                required
                            />
                        </div>
                        <select
                            value={formData.vehicle}
                            onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--surface)', color: 'white' }}
                        >
                            <option value="Car">Car</option>
                            <option value="Bike">Bike</option>
                            <option value="Scooter">Scooter</option>
                        </select>
                        <Button type="submit" style={{ marginTop: '1rem' }}>Post Ride</Button>
                    </form>
                </Card>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
                {rides.map(ride => (
                    <Card key={ride.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                                <img
                                    src={ride.driver.avatar}
                                    alt={ride.driver.name}
                                    style={{ width: '32px', height: '32px', borderRadius: '50%' }}
                                />
                                <span style={{ fontWeight: '600' }}>{ride.driver.name}</span>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>• {ride.vehicle}</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                                    <MapPin size={16} color="var(--primary)" />
                                    <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{ride.destination}</span>
                                </div>
                                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', color: 'var(--text-muted)' }}>
                                    <Clock size={16} />
                                    <span>{ride.time}</span>
                                    <span style={{ margin: '0 0.5rem' }}>|</span>
                                    <Users size={16} />
                                    <span>{ride.seats} seats</span>
                                </div>
                            </div>
                        </div>
                        <Button variant="secondary" style={{ height: 'fit-content' }}>Request</Button>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RideShare;
