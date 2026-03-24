import React from 'react';
import { Network, Activity, Building2, HeartHandshake, TrendingUp, Filter } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fundingFlowData = [
    { month: 'Jan', amount: 1.2 },
    { month: 'Feb', amount: 2.4 },
    { month: 'Mar', amount: 3.1 },
    { month: 'Apr', amount: 4.8 },
    { month: 'May', amount: 6.5 },
    { month: 'Jun', amount: 8.9 }, // Millions
];

export default function AdminDashboard() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--bg-main)', overflowY: 'auto' }}>

            {/* Admin Header */}
            <header style={{
                height: '72px',
                backgroundColor: 'var(--primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 var(--space-8)',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <Network size={24} color="var(--accent)" />
                    <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>ImpactBridge Admin</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--primary-light)' }}>Platform Status:</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--success)' }}>
                        <Activity size={16} /> Operational
                    </span>
                </div>
            </header>

            <main style={{ padding: 'var(--space-8)', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-8)' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Platform Overview</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Monitor ecosystem growth, transaction volume, and network health.</p>
                    </div>
                    <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        <Filter size={16} /> Last 6 Months
                    </button>
                </div>

                {/* Top KPI Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
                    <div className="card" style={{ padding: 'var(--space-6)', borderTop: '4px solid var(--primary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                            <div style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase' }}>Total Capital Mobilized</div>
                            <TrendingUp size={20} color="var(--success)" />
                        </div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>$8.9M</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--success)', fontWeight: 500 }}>+120% YoY Growth</div>
                    </div>

                    <div className="card" style={{ padding: 'var(--space-6)', borderTop: '4px solid var(--info)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                            <div style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase' }}>Verified NGOs</div>
                            <HeartHandshake size={20} color="var(--info)" />
                        </div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>145</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>12 pending verification</div>
                    </div>

                    <div className="card" style={{ padding: 'var(--space-6)', borderTop: '4px solid #8b5cf6' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                            <div style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase' }}>Active Corporates</div>
                            <Building2 size={20} color="#8b5cf6" />
                        </div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>42</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>8 new this month</div>
                    </div>
                </div>

                {/* Charts & Tables */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>

                    <div className="card" style={{ padding: 'var(--space-6)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-6)' }}>Funding Volume (Millions USD)</h3>
                        <div style={{ height: '350px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={fundingFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}M`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                                        formatter={(value: any) => [`$${value}M`, 'Volume']}
                                    />
                                    <Line type="monotone" dataKey="amount" stroke="var(--accent)" strokeWidth={4} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="card" style={{ padding: 'var(--space-6)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-6)' }}>Recent Transactions</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            {[
                                { id: 'tx-1', date: 'Today', amount: '$150,000', from: 'TechNova', to: 'EduAccess' },
                                { id: 'tx-2', date: 'Yesterday', amount: '$85,000', from: 'AquaSource', to: 'CleanWater Org' },
                                { id: 'tx-3', date: 'Yesterday', amount: '$200,000', from: 'GreenEarth', to: 'AgroRoots' },
                                { id: 'tx-4', date: '3 days ago', amount: '$50,000', from: 'GlobalBank', to: 'WomenFirst' },
                            ].map(tx => (
                                <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--border)' }}>
                                    <div>
                                        <div style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.875rem' }}>{tx.amount}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.from} &rarr; {tx.to}</div>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        {tx.date}
                                    </div>
                                </div>
                            ))}
                            <button className="btn" style={{ width: '100%', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem', marginTop: 'var(--space-2)' }}>
                                View All Ledger Entries
                            </button>
                        </div>
                    </div>

                </div>

            </main>
        </div>
    );
}
