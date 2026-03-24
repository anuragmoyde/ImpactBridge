import React from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Building2, HeartHandshake } from 'lucide-react';
import '../../components/layout.css';

// Using a common style for auth layout
const authContainerStyle: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-main)',
    padding: 'var(--space-4)',
};

const authCardStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '480px',
    backgroundColor: 'var(--surface)',
    borderRadius: 'var(--radius-xl)',
    boxShadow: 'var(--shadow-xl)',
    padding: 'var(--space-8)',
    border: '1px solid var(--border)',
};

const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: 'var(--space-3)',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    marginTop: 'var(--space-2)',
    fontSize: '1rem',
    transition: 'border-color var(--transition-fast)',
    outline: 'none',
};

export const LoginPage = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Dummy login - push to NGO dashboard for demo purposes
        navigate('/ngo/dashboard');
    };

    return (
        <div style={authContainerStyle}>
            <div style={authCardStyle} className="animate-slide-up">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>Welcome back to ImpactBridge</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>Enter your details to sign in to your account.</p>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div>
                        <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Email address</label>
                        <input type="email" placeholder="you@example.com" style={inputStyle} required />
                    </div>
                    <div>
                        <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Password</label>
                        <input type="password" placeholder="••••••••" style={inputStyle} required />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                        Sign In
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: 'var(--space-6)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Don't have an account? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600 }}>Register here</Link>
                </p>
            </div>
        </div>
    );
};

export const SignupPage = () => {
    const [searchParams] = useSearchParams();
    const initialRole = searchParams.get('role') || 'corporate';
    const [role, setRole] = React.useState(initialRole);
    const navigate = useNavigate();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/onboarding?role=${role}`);
    };

    return (
        <div style={authContainerStyle}>
            <div style={authCardStyle} className="animate-slide-up">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>Create your account</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>Join the infrastructure for smarter CSR.</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                    <button
                        type="button"
                        onClick={() => setRole('corporate')}
                        style={{
                            padding: 'var(--space-4)',
                            borderRadius: 'var(--radius-lg)',
                            border: `2px solid ${role === 'corporate' ? 'var(--primary)' : 'var(--border)'}`,
                            backgroundColor: role === 'corporate' ? 'rgba(10, 25, 47, 0.05)' : 'transparent',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)',
                            transition: 'all var(--transition-fast)'
                        }}
                    >
                        <Building2 size={24} color={role === 'corporate' ? 'var(--primary)' : 'var(--text-muted)'} />
                        <span style={{ fontWeight: role === 'corporate' ? 600 : 500, color: role === 'corporate' ? 'var(--primary)' : 'var(--text-muted)' }}>Corporate</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setRole('ngo')}
                        style={{
                            padding: 'var(--space-4)',
                            borderRadius: 'var(--radius-lg)',
                            border: `2px solid ${role === 'ngo' ? 'var(--accent)' : 'var(--border)'}`,
                            backgroundColor: role === 'ngo' ? 'var(--success-bg)' : 'transparent',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)',
                            transition: 'all var(--transition-fast)'
                        }}
                    >
                        <HeartHandshake size={24} color={role === 'ngo' ? 'var(--accent)' : 'var(--text-muted)'} />
                        <span style={{ fontWeight: role === 'ngo' ? 600 : 500, color: role === 'ngo' ? 'var(--accent)' : 'var(--text-muted)' }}>NGO / Non-profit</span>
                    </button>
                </div>

                <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div>
                        <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Organization Name</label>
                        <input type="text" placeholder="Acme Corp" style={inputStyle} required />
                    </div>
                    <div>
                        <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Work Email</label>
                        <input type="email" placeholder="you@organization.com" style={inputStyle} required />
                    </div>
                    <div>
                        <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Password</label>
                        <input type="password" placeholder="••••••••" style={inputStyle} required />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                        Continue
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: 'var(--space-6)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Log in</Link>
                </p>
            </div>
        </div>
    );
};
