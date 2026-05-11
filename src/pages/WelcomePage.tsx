import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../api/axiosConfig';

const WelcomePage: React.FC = () => {
    const { bankerName, logout } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = React.useState<string>('');

    // useEffect runs after the component renders.
    // Think of it like @PostConstruct in Spring — do something when the page loads.
    // The [] at the end means "run this only once when page first loads"
    useEffect(() => {

        // If no banker in context, redirect back to login
        if (!bankerName) {
            navigate('/login');
            return;
        }

        // Call the hello endpoint from our backend
        axiosInstance.get('/api/beneficiary/hello')
            .then((response) => {
                setMessage(response.data);
            })
            .catch(() => {
                setMessage('Welcome to Beneficiary Project');
            });

    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h1 style={styles.title}>{message}</h1>
                    <p style={styles.bankerName}>
                        Hello, <strong>{bankerName}</strong>! 👋
                    </p>
                </div>

                <div style={styles.divider} />

                <p style={styles.description}>
                    You have successfully logged in to the Beneficiary Project.
                    More features coming soon.
                </p>

                <button onClick={handleLogout} style={styles.logoutButton}>
                    Logout
                </button>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f0f2f5',
    },
    card: {
        backgroundColor: '#ffffff',
        padding: '48px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '520px',
        textAlign: 'center',
    },
    header: {
        marginBottom: '24px',
    },
    title: {
        fontSize: '26px',
        color: '#1a1a1a',
        marginBottom: '12px',
        fontWeight: 700,
    },
    bankerName: {
        fontSize: '18px',
        color: '#444',
    },
    divider: {
        height: '1px',
        backgroundColor: '#e8e8e8',
        margin: '24px 0',
    },
    description: {
        fontSize: '14px',
        color: '#888',
        marginBottom: '32px',
        lineHeight: '1.6',
    },
    logoutButton: {
        padding: '10px 32px',
        backgroundColor: '#ffffff',
        color: '#c41e3a',
        border: '2px solid #c41e3a',
        borderRadius: '4px',
        fontSize: '14px',
        fontWeight: 600,
        cursor: 'pointer',
    },
};

export default WelcomePage;