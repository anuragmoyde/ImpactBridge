import React from 'react';

const mockPipeline = {
    submitted: [
        { id: '1', title: 'Healthcare Access Expansion', company: 'HealthFirst Group', date: '3 days ago', amount: '$120,000' }
    ],
    underReview: [
        { id: '2', title: 'Clean Water Initiative', company: 'AquaSource Ltd', date: '1 week ago', amount: '$85,000' }
    ],
    shortlisted: [
        { id: '3', title: 'Digital Literacy for Girls', company: 'TechNova Solutions', date: '2 weeks ago', amount: '$150,000' }
    ],
    approved: [
        { id: '4', title: 'Agro-forestry Program', company: 'GreenEarth Corp', date: '1 month ago', amount: '$200,000' }
    ]
};

const Column = ({ title, count, items, color, bg }: { title: string, count: number, items: any[], color: string, bg: string }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', minWidth: '300px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 'var(--space-2)', borderBottom: `2px solid ${color}` }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--primary)' }}>{title}</h3>
            <span style={{ backgroundColor: bg, color: color, padding: '2px 8px', borderRadius: 'var(--radius-xl)', fontSize: '0.75rem', fontWeight: 700 }}>{count}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {items.map(item => (
                <div key={item.id} className="card" style={{ padding: 'var(--space-4)' }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 'var(--space-1)' }}>{item.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 'var(--space-3)' }}>{item.company}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <span>{item.date}</span>
                        <span style={{ fontWeight: 600, color: 'var(--primary-light)' }}>{item.amount}</span>
                    </div>
                </div>
            ))}
            {items.length === 0 && (
                <div style={{ padding: 'var(--space-4)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', border: '1px dashed var(--border)', borderRadius: 'var(--radius-md)' }}>
                    No applications
                </div>
            )}
        </div>
    </div>
);

export default function NgoApplications() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>My Applications</h1>
                <p style={{ color: 'var(--text-muted)' }}>Track the status of your CSR grant proposals.</p>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-6)', overflowX: 'auto', paddingBottom: 'var(--space-4)' }}>
                <Column title="Submitted" count={mockPipeline.submitted.length} items={mockPipeline.submitted} color="var(--text-muted)" bg="var(--border)" />
                <Column title="Under Review" count={mockPipeline.underReview.length} items={mockPipeline.underReview} color="var(--warning)" bg="var(--warning-bg)" />
                <Column title="Shortlisted" count={mockPipeline.shortlisted.length} items={mockPipeline.shortlisted} color="var(--info)" bg="var(--info-bg)" />
                <Column title="Approved & Funded" count={mockPipeline.approved.length} items={mockPipeline.approved} color="var(--success)" bg="var(--success-bg)" />
            </div>
        </div>
    );
}
