import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Compass, Briefcase, FileText, Settings, Bell, Leaf, LogOut } from 'lucide-react';

interface PortalNavItem {
    title: string;
    path: string;
    icon: React.ElementType;
}

const ngoNav: PortalNavItem[] = [
    { title: 'Dashboard', path: '/ngo/dashboard', icon: LayoutDashboard },
    { title: 'Marketplace', path: '/ngo/marketplace', icon: Compass },
    { title: 'My Applications', path: '/ngo/applications', icon: Briefcase },
    { title: 'Impact Reports', path: '/ngo/reports', icon: FileText },
];

const corporateNav: PortalNavItem[] = [
    { title: 'Portfolio', path: '/corporate/dashboard', icon: LayoutDashboard },
    { title: 'Discover NGOs', path: '/corporate/discover', icon: Compass },
    { title: 'Applications', path: '/corporate/applications', icon: Briefcase },
    { title: 'Impact Tracking', path: '/corporate/impact', icon: FileText },
];

export default function DashboardLayout({ role = 'ngo' }: { role?: 'ngo' | 'corporate' }) {
    const location = useLocation();
    const navItems = role === 'ngo' ? ngoNav : corporateNav;

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                backgroundColor: 'var(--surface)',
                borderRight: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                top: 0, bottom: 0, left: 0
            }}>
                <div style={{ padding: 'var(--space-6) var(--space-6)', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--primary)', fontWeight: 700, fontSize: '1.25rem' }}>
                        <Leaf className="brand-icon" size={24} />
                        ImpactBridge
                    </div>
                </div>

                <div style={{ padding: 'var(--space-6)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-2)' }}>
                        Menu
                    </div>
                    {navItems.map((item) => {
                        const isActive = location.pathname.startsWith(item.path);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                                    padding: 'var(--space-3)',
                                    borderRadius: 'var(--radius-md)',
                                    backgroundColor: isActive ? 'var(--info-bg)' : 'transparent',
                                    color: isActive ? 'var(--info)' : 'var(--text-muted)',
                                    fontWeight: isActive ? 600 : 500,
                                    transition: 'all var(--transition-fast)',
                                    textDecoration: 'none'
                                }}
                            >
                                <Icon size={20} />
                                {item.title}
                            </Link>
                        );
                    })}
                </div>

                <div style={{ padding: 'var(--space-6)', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <Link to={`/${role}/settings`} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', color: 'var(--text-muted)', fontWeight: 500, borderRadius: 'var(--radius-md)', textDecoration: 'none' }}>
                        <Settings size={20} /> Settings
                    </Link>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', color: 'var(--text-muted)', fontWeight: 500, borderRadius: 'var(--radius-md)', textDecoration: 'none' }}>
                        <LogOut size={20} /> Log out
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
                {/* Top Navbar Component */}
                <header style={{
                    height: '72px',
                    backgroundColor: 'var(--surface)',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 var(--space-8)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 40
                }}>
                    <div style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '1.125rem' }}>
                        {role === 'ngo' ? 'Education for All Foundation' : 'Acme Corporation CSR'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                        <button style={{ position: 'relative', color: 'var(--text-muted)', padding: 'var(--space-2)', borderRadius: '50%', backgroundColor: 'var(--bg-main)' }}>
                            <Bell size={20} />
                            <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', backgroundColor: 'var(--danger)', borderRadius: '50%' }}></span>
                        </button>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                            {role === 'ngo' ? 'EA' : 'AC'}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div style={{ padding: 'var(--space-8)', flex: 1 }} className="animate-fade-in">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
