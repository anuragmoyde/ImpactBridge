import React, { useState } from 'react';
import { Sparkles, Check, X, FileText, MapPin } from 'lucide-react';

const mockApplications = [
    {
        id: 'app-1',
        ngoName: 'EduAccess Foundation',
        project: 'Digital Literacy for Rural Schools',
        matchScore: 98,
        location: 'Maharashtra',
        requested: '$140,000',
        summary: 'Proposing the rapid setup of 50 remote tech labs within 18 months. Highly qualified team with 15+ years experience.',
        status: 'pending'
    },
    {
        id: 'app-2',
        ngoName: 'Vidya Vihar Trust',
        project: 'Digital Literacy for Rural Schools',
        matchScore: 85,
        location: 'Rajasthan',
        requested: '$150,000',
        summary: 'Focusing on teacher training first. Strong government backing but less direct experience in hardware deployment.',
        status: 'pending'
    },
    {
        id: 'app-3',
        ngoName: 'Teach For Tomorrow',
        project: 'Digital Literacy for Rural Schools',
        matchScore: 62,
        location: 'Pan-India',
        requested: '$200,000',
        summary: 'Scale is too large for current budget, but excellent track record. Requesting higher budget than mandate.',
        status: 'pending'
    }
];

export default function CorporateApplications() {
    const [apps, setApps] = useState(mockApplications);

    const handleAction = (id: string, action: 'shortlist' | 'reject') => {
        setApps(apps.map(app => app.id === id ? { ...app, status: action } : app));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {/* Header */}
            <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Review Applications</h1>
                <p style={{ color: 'var(--text-muted)' }}>Evaluate proposals from verified NGOs for your active CSR opportunities.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-6)' }}>
                {apps.map(app => (
                    <div key={app.id} className="card" style={{ display: 'flex', flexDirection: 'column', opacity: app.status === 'reject' ? 0.6 : 1 }}>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>{app.ngoName}</h3>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '2px' }}>For: {app.project}</div>
                            </div>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: '4px',
                                padding: '4px 8px', borderRadius: 'var(--radius-md)', fontWeight: 600, fontSize: '0.875rem',
                                backgroundColor: app.matchScore > 90 ? 'var(--success-bg)' : app.matchScore > 70 ? 'var(--warning-bg)' : 'var(--danger-bg)',
                                color: app.matchScore > 90 ? 'var(--success)' : app.matchScore > 70 ? 'var(--warning)' : 'var(--danger)'
                            }}>
                                <Sparkles size={14} /> {app.matchScore}% Match
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: 'var(--space-4)', color: 'var(--text-main)', fontSize: '0.875rem', marginBottom: 'var(--space-4)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={16} color="var(--text-muted)" /> {app.location}</span>
                            <span style={{ fontWeight: 600 }}>Req: {app.requested}</span>
                        </div>

                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: 'var(--space-6)', flex: 1 }}>
                            "{app.summary}"
                        </p>

                        {/* Actions */}
                        {app.status === 'pending' ? (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                                <button onClick={() => handleAction(app.id, 'reject')} className="btn btn-outline" style={{ color: 'var(--danger)', borderColor: 'var(--danger-bg)' }}>
                                    <X size={16} /> Reject
                                </button>
                                <button onClick={() => handleAction(app.id, 'shortlist')} className="btn btn-primary" style={{ backgroundColor: 'var(--info)' }}>
                                    <Check size={16} /> Shortlist
                                </button>
                            </div>
                        ) : (
                            <div style={{
                                textAlign: 'center', padding: 'var(--space-2)', borderRadius: 'var(--radius-md)', fontWeight: 600,
                                backgroundColor: app.status === 'shortlist' ? 'var(--info-bg)' : 'var(--bg-main)',
                                color: app.status === 'shortlist' ? 'var(--info)' : 'var(--text-muted)'
                            }}>
                                {app.status === 'shortlist' ? 'Shortlisted' : 'Rejected'}
                            </div>
                        )}

                        <button className="btn" style={{ width: '100%', marginTop: 'var(--space-3)', color: 'var(--text-muted)', border: '1px solid var(--border)', fontSize: '0.875rem' }}>
                            <FileText size={16} /> View Full Proposal PDF
                        </button>

                    </div>
                ))}
            </div>
        </div>
    );
}
