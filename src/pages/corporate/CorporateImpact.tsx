import React from 'react';
import { CheckCircle2, Circle, Eye, Map, ArrowRight } from 'lucide-react';

const mockMilestones = [
    { id: 1, title: 'Project Initiation & First Tranche', date: 'Jan 15, 2026', status: 'completed', report: 'Tranche1_Receipt.pdf' },
    { id: 2, title: 'Q1 Impact Report (1000 beneficiaries reached)', date: 'Apr 15, 2026', status: 'completed', report: 'Q1_Impact_Report.pdf' },
    { id: 3, title: 'Midline Evaluation & Second Tranche', date: 'Jul 15, 2026', status: 'pending', report: null },
    { id: 4, title: 'Final Program Audit', date: 'Dec 15, 2026', status: 'upcoming', report: null },
];

export default function CorporateImpact() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Impact Tracking</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Monitor real-time progress of your funded CSR initiatives.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: 'var(--space-8)' }}>

                {/* Timeline View */}
                <div className="card" style={{ padding: 'var(--space-8)' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-8)' }}>
                        Digital Literacy for Rural Schools <span style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 500 }}>by EduAccess</span>
                    </h2>

                    <div style={{ position: 'relative', paddingLeft: '24px' }}>
                        {/* Vertical Line */}
                        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '9px', width: '2px', backgroundColor: 'var(--border)' }}></div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                            {mockMilestones.map((m, i) => (
                                <div key={m.id} style={{ position: 'relative', opacity: m.status === 'upcoming' ? 0.6 : 1 }}>
                                    {/* Node */}
                                    <div style={{
                                        position: 'absolute', left: '-24px', top: '2px',
                                        backgroundColor: 'var(--surface)' // hide border behind
                                    }}>
                                        {m.status === 'completed' ? (
                                            <CheckCircle2 color="var(--success)" fill="var(--success-bg)" size={20} />
                                        ) : m.status === 'pending' ? (
                                            <Circle color="var(--primary)" fill="white" size={20} strokeWidth={3} />
                                        ) : (
                                            <Circle color="var(--border)" fill="white" size={20} />
                                        )}
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 'var(--space-1)' }}>{m.title}</h4>
                                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{m.date}</p>
                                        </div>

                                        {m.report && (
                                            <button className="btn" style={{ padding: 'var(--space-2) var(--space-3)', backgroundColor: 'var(--info-bg)', color: 'var(--info)', fontSize: '0.875rem' }}>
                                                <Eye size={16} /> View Report
                                            </button>
                                        )}
                                        {m.status === 'pending' && (
                                            <span style={{ fontSize: '0.875rem', color: 'var(--warning)', fontWeight: 600, backgroundColor: 'var(--warning-bg)', padding: '4px 8px', borderRadius: '4px' }}>
                                                Action Required
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Impact Map Preview */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                        <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <Map size={20} color="var(--primary)" />
                            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>Geographic Impact Map</span>
                        </div>
                        {/* Visual map placeholder */}
                        <div style={{ height: '200px', backgroundColor: '#e2e8f0', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} alt="Map placeholder" />
                            <div style={{ position: 'absolute', width: '16px', height: '16px', backgroundColor: 'var(--info)', borderRadius: '50%', border: '2px solid white', boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.2)', top: '40%', left: '30%' }}></div>
                            <div style={{ position: 'absolute', width: '16px', height: '16px', backgroundColor: 'var(--accent)', borderRadius: '50%', border: '2px solid white', boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.2)', top: '60%', left: '50%' }}></div>
                        </div>
                        <div style={{ padding: 'var(--space-4)' }}>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>Currently operating in 4 districts across Maharashtra with 12 active learning centers.</p>
                            <button className="btn" style={{ width: '100%', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'var(--space-1)' }}>
                                View Full Map <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
