import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginApi } from '../api/auth';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {

    // useState - think of these as local variables that React watches.
    // When they change, the component re-renders automatically.
    const [email, setEmail] = useState<string>('');
    const [pwd, setPwd] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    // useNavigate - programmatically redirect to another route
    // same idea as redirect() in Spring MVC
    const navigate = useNavigate();

    // useAuth - get the login function from our global AuthContext
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // prevent browser default form submit behaviour
        setError('');
        setLoading(true);

        try {
            const response = await loginApi({ email, pwd });

            if (response.success) {
                login(response.bankerName); // store banker name in context
                navigate('/welcome');       // redirect to welcome page
            } else {
                setError(response.message);
            }
        } catch (err: any) {
            setError('Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Beneficiary Project</h2>
                <p style={styles.subtitle}>Sign in to your account</p>

                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@wellsfargo.com"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={pwd}
                            onChange={(e) => setPwd(e.target.value)}
                            placeholder="Enter your password"
                            style={styles.input}
                            required
                        />
                    </div>

                    {error && <p style={styles.error}>{error}</p>}

                    <button
                        type="submit"
                        style={styles.button}
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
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
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px',
    },
    title: {
        textAlign: 'center',
        marginBottom: '8px',
        color: '#1a1a1a',
        fontSize: '24px',
    },
    subtitle: {
        textAlign: 'center',
        color: '#666',
        marginBottom: '24px',
        fontSize: '14px',
    },
    field: {
        marginBottom: '16px',
    },
    label: {
        display: 'block',
        marginBottom: '6px',
        fontSize: '14px',
        fontWeight: 500,
        color: '#333',
    },
    input: {
        width: '100%',
        padding: '10px 12px',
        border: '1px solid #d9d9d9',
        borderRadius: '4px',
        fontSize: '14px',
        boxSizing: 'border-box',
        outline: 'none',
    },
    button: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#c41e3a',
        color: '#ffffff',
        border: 'none',
        borderRadius: '4px',
        fontSize: '16px',
        fontWeight: 600,
        cursor: 'pointer',
        marginTop: '8px',
    },
    error: {
        color: '#c41e3a',
        fontSize: '13px',
        marginBottom: '12px',
        textAlign: 'center',
    },
};

export default LoginPage;