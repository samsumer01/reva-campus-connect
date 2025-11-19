import React, { createContext, useState, useContext, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // User State (Mock for now, could be Firebase Auth later)
    const [user, setUser] = useState({
        name: 'Student User',
        handle: '@student',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        role: 'Student'
    });

    // Data States
    const [posts, setPosts] = useState([]);
    const [rides, setRides] = useState([]);
    const [lostItems, setLostItems] = useState([]);
    const [events, setEvents] = useState([]);
    const [clubs, setClubs] = useState([]);
    const [messages, setMessages] = useState([]);

    // --- Real-time Listeners ---

    // Posts Listener
    useEffect(() => {
        const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setPosts(postsData);
        });
        return () => unsubscribe();
    }, []);

    // Rides Listener
    useEffect(() => {
        const q = query(collection(db, 'rides'), orderBy('date', 'asc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const ridesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setRides(ridesData);
        });
        return () => unsubscribe();
    }, []);

    // Lost & Found Listener
    useEffect(() => {
        const q = query(collection(db, 'lostItems'), orderBy('date', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const itemsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setLostItems(itemsData);
        });
        return () => unsubscribe();
    }, []);

    // Events Listener
    useEffect(() => {
        const q = query(collection(db, 'events'), orderBy('date', 'asc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const eventsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setEvents(eventsData);
        });
        return () => unsubscribe();
    }, []);

    // Clubs Listener
    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'clubs'), (snapshot) => {
            const clubsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setClubs(clubsData);
        });
        return () => unsubscribe();
    }, []);

    // Messages Listener (Mock for now, but structure ready)
    useEffect(() => {
        // In a real app, this would query messages for the current user
        // For now, we'll keep the mock data or fetch from a 'messages' collection if you want
        // keeping mock for simplicity in this step unless requested
        const mockMessages = [
            {
                id: 1,
                contact: { name: 'Sarah Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
                lastMessage: 'Hey, are you going to the hackathon?',
                timestamp: new Date().toISOString(),
                unread: 2,
                history: [
                    { id: 1, sender: 'them', text: 'Hey, are you going to the hackathon?', time: '10:30 AM' }
                ]
            }
        ];
        setMessages(mockMessages);
    }, []);


    // --- Actions ---

    const addPost = async (post) => {
        try {
            await addDoc(collection(db, 'posts'), {
                ...post,
                author: user,
                likes: 0,
                comments: 0,
                timestamp: serverTimestamp() // Use server timestamp
            });
        } catch (error) {
            console.error("Error adding post: ", error);
        }
    };

    const addRide = async (ride) => {
        try {
            await addDoc(collection(db, 'rides'), {
                ...ride,
                driver: user,
                timestamp: serverTimestamp()
            });
        } catch (error) {
            console.error("Error adding ride: ", error);
        }
    };

    const addClubPost = async (clubId, content) => {
        // This is a bit more complex with subcollections or updating the club document
        // For simplicity, let's assume we update the club document's 'posts' array
        // OR we create a new collection 'club_posts'
        // Let's stick to updating the club doc for now or just console log as this might need schema change
        console.log("Adding club post (pending implementation):", clubId, content);
    };

    const sendMessage = (chatId, text) => {
        // Mock implementation
        setMessages(prev => prev.map(chat => {
            if (chat.id === chatId) {
                return {
                    ...chat,
                    lastMessage: text,
                    timestamp: new Date().toISOString(),
                    history: [...chat.history, { id: Date.now(), sender: 'me', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
                };
            }
            return chat;
        }));
    };

    return (
        <AppContext.Provider value={{
            user, posts, addPost,
            rides, addRide,
            lostItems, setLostItems,
            events, setEvents,
            clubs, setClubs, addClubPost,
            messages, setMessages, sendMessage
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
