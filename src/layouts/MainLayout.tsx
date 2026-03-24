import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import '../components/layout.css';

export default function MainLayout() {
    return (
        <div className="layout-wrapper">
            <header className="layout-header">
                <Link to="/" className="brand">
                    <Leaf className="brand-icon" size={28} />
                    ImpactBridge
                </Link>
                <nav className="header-nav">
                    <a href="/#opportunities" className="nav-link">Opportunities</a>
                    <a href="/#how-it-works" className="nav-link">How it Works</a>
                    <a href="/#pricing" className="nav-link">Pricing</a>
                    <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border)' }} />
                    <Link to="/login" className="nav-link">Log in</Link>
                    <Link to="/signup" className="btn btn-primary">Get Started</Link>
                </nav>
            </header>
            <main className="layout-main animate-fade-in">
                <Outlet />
            </main>
            <footer style={{ backgroundColor: 'var(--surface)', padding: 'var(--space-12) var(--space-8)', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p>&copy; {new Date().getFullYear()} ImpactBridge. Building the Infrastructure for Smarter CSR.</p>
            </footer>
        </div>
    );
}
