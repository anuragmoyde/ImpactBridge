import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Building, Target, PieChart, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const deploymentData = [
    { month: 'Jan', deployed: 50 },
    { month: 'Feb', deployed: 120 },
    { month: 'Mar', deployed: 180 },
    { month: 'Apr', deployed: 290 },
    { month: 'May', deployed: 450 },
    { month: 'Jun', deployed: 650 }, // thousands
];

const impactData = [
    { theme: 'Education', beneficiaries: 12000 },
    { theme: 'Healthcare', beneficiaries: 8500 },
    { theme: 'Environment', beneficiaries: 3000 },
    { theme: 'Livelihood', beneficiaries: 5400 }
];

export default function CorporateDashboard() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {/* Page Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>CSR Portfolio</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Overview of your capital deployment and impact generated.</p>
                </div>
                <Link to="/corporate/create-project" className="btn btn-primary">
                    + Create CSR Opportunity
                </Link>
            </div>

            {/* Top Level KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-6)' }}>

                <div className="card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>Total Budget Deployed</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>$650k</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <ArrowUpRight size={16} /> 43% of Annual Goal
                    </div>
                </div>

                <div className="card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>Active Projects</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>8</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <Target size={16} /> Across 3 themes
                    </div>
                </div>

                <div className="card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>Beneficiaries Reached</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>28.9k</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <Users size={16} /> Data from latest reports
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-6)' }}>

                {/* Funding Deployed Chart */}
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 'var(--space-4)' }}>Capital Deployed (YTD)</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={deploymentData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorDeploy" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                                    formatter={(value: any) => [`$${value},000`, 'Deployed']}
                                />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <Area type="monotone" dataKey="deployed" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorDeploy)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Impact by Theme Bar Chart */}
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 'var(--space-4)' }}>Beneficiaries by Theme</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={impactData} layout="vertical" margin={{ top: 0, right: 0, left: 30, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
                                <XAxis type="number" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                                <YAxis dataKey="theme" type="category" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} width={100} />
                                <Tooltip cursor={{ fill: 'var(--bg-main)' }} contentStyle={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', border: 'none', boxShadow: 'var(--shadow-lg)' }} />
                                <Bar dataKey="beneficiaries" fill="var(--accent)" radius={[0, 4, 4, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

        </div>
    );
}
