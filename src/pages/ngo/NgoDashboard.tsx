import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const impactData = [
    { month: 'Jan', beneficiaries: 1200 },
    { month: 'Feb', beneficiaries: 1900 },
    { month: 'Mar', beneficiaries: 2400 },
    { month: 'Apr', beneficiaries: 3100 },
    { month: 'May', beneficiaries: 4500 },
    { month: 'Jun', beneficiaries: 5000 },
];

export default function NgoDashboard() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {/* Page Header */}
            <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Dashboard</h1>
                <p style={{ color: 'var(--text-muted)' }}>Here is what's happening with your CSR applications and impact metrics.</p>
            </div>

            {/* Top Level KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-6)' }}>

                <div className="card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>Active Partnerships</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>3</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <ArrowUpRight size={16} /> +1 this quarter
                    </div>
                </div>

                <div className="card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>Funding Secured</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>$240k</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <ArrowUpRight size={16} /> +15% vs last year
                    </div>
                </div>

                <div className="card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>Pending Applications</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>5</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <Clock size={16} /> 2 awaiting review
                    </div>
                </div>
            </div>

            {/* Charts & Details Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>

                {/* Chart area */}
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)' }}>Beneficiaries Reached (YTD)</h3>
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={impactData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                                    itemStyle={{ color: 'var(--primary)', fontWeight: 600 }}
                                />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <Area type="monotone" dataKey="beneficiaries" stroke="var(--accent)" strokeWidth={3} fillOpacity={1} fill="url(#colorB)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pipeline Mini-view */}
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)' }}>Application Pipeline</h3>
                        <Link to="/ngo/applications" style={{ fontSize: '0.875rem', color: 'var(--info)', fontWeight: 500 }}>View all</Link>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        {[
                            { company: 'TechNova CSR', project: 'Digital Literacy for Girls', status: 'Shortlisted', color: 'var(--info)', bg: 'var(--info-bg)' },
                            { company: 'GlobalBank Foundation', project: 'Rural Financial Inclusion', status: 'Under Review', color: 'var(--warning)', bg: 'var(--warning-bg)' },
                            { company: 'GreenEarth Corp', project: 'Agro-forestry Initiative', status: 'Approved', color: 'var(--success)', bg: 'var(--success-bg)' },
                        ].map((app, i) => (
                            <div key={i} style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--bg-main)' }}>
                                <div style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '2px' }}>{app.project}</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>{app.company}</div>
                                <span style={{
                                    display: 'inline-flex', padding: 'var(--space-1) var(--space-2)',
                                    borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 600,
                                    color: app.color, backgroundColor: app.bg
                                }}>
                                    {app.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
