import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Target, Calendar, CheckCircle2 } from 'lucide-react';

export default function CreateProjectPage() {
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            navigate('/corporate/dashboard');
        }, 2000);
    };

    if (isSubmitted) {
        return (
            <div style={{ height: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 'var(--space-4)' }} className="animate-fade-in">
                <CheckCircle2 size={64} style={{ color: 'var(--success)' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>Project Published Successfully</h2>
                <p style={{ color: 'var(--text-muted)' }}>NGOs will now be able to discover and apply to this CSR opportunity.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <Link to="/corporate/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', textDecoration: 'none' }}>
                <ArrowLeft size={16} /> Back to Dashboard
            </Link>

            <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Create CSR Opportunity</h1>
                <p style={{ color: 'var(--text-muted)' }}>Publish a new funding mandate to our curated NGO network.</p>
            </div>

            <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>

                {/* Section 1 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-2)' }}>
                        <Target size={20} /> Project Details
                    </h3>

                    <div>
                        <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Project Title</label>
                        <input type="text" required placeholder="e.g. Digital Literacy for Rural Schools" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>CSR Theme</label>
                            <select required style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'white' }}>
                                <option>Education</option>
                                <option>Healthcare</option>
                                <option>Environment</option>
                                <option>Women Empowerment</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Geographic focus</label>
                            <input type="text" required placeholder="e.g. Maharashtra" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Funding Amount ($)</label>
                            <input type="number" required placeholder="150000" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Expected Beneficiaries</label>
                            <input type="number" required placeholder="5000" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                    </div>

                    <div>
                        <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Project Description</label>
                        <textarea required rows={4} placeholder="Describe the objectives and expected outcomes..." style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontFamily: 'inherit' }} />
                    </div>
                </div>

                {/* Section 2 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-2)' }}>
                        <Calendar size={20} /> Timelines & Milestones
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Application Deadline</label>
                            <input type="date" required style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Project Duration (Months)</label>
                            <input type="number" required placeholder="12" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                    </div>

                    <div style={{ backgroundColor: 'var(--bg-main)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Impact Reporting Frequency</label>
                        <select style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'white' }}>
                            <option>Quarterly</option>
                            <option>Bi-Annually</option>
                            <option>Annually</option>
                        </select>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ padding: 'var(--space-3)', fontSize: '1.125rem' }}>
                    Publish Opportunity
                </button>
            </form>
        </div>
    );
}
