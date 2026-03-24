import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building, Calendar, MapPin, Sparkles, Target, UploadCloud, CheckCircle2 } from 'lucide-react';

export default function ProjectDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isApplying, setIsApplying] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Mock fetching project data
    const project = {
        title: 'Digital Literacy for Rural Schools',
        company: 'TechNova Solutions',
        funding: '$150,000',
        deadline: 'Oct 30, 2026',
        location: 'Pan-India',
        theme: 'Education',
        matchScore: 94,
        description: 'We are looking to fund a high-impact NGO capable of delivering comprehensive digital literacy programs across rural schools in India. The goal is to set up computer labs, provide internet access, and train educators.',
        expectedDeliverables: [
            'Set up 50+ fully functional computer labs',
            'Train 5,000+ students on basic digital literacy',
            'Train 200+ teachers to integrate tech into curriculum',
            'Submit bi-annual impact assessment reports'
        ],
        eligibility: [
            'Registered 80G and 12A NGO',
            'Minimum 5 years of operation in education sector',
            'Prior experience handling >$100k CSR budgets'
        ]
    };

    const handleApply = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            navigate('/ngo/applications');
        }, 2000);
    };

    if (isSubmitted) {
        return (
            <div style={{ height: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 'var(--space-4)' }} className="animate-fade-in">
                <CheckCircle2 size={64} style={{ color: 'var(--success)' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>Application Submitted Successfully</h2>
                <p style={{ color: 'var(--text-muted)' }}>TechNova CSR team will review your application. Track status in your Pipeline.</p>
            </div>
        );
    }

    if (isApplying) {
        return (
            <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <button onClick={() => setIsApplying(false)} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>
                    <ArrowLeft size={16} /> Back to Project Details
                </button>

                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-8)' }}>
                    Application for {project.title}
                </h1>

                <form onSubmit={handleApply} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <div>
                        <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Proposal Summary</label>
                        <textarea required rows={5} placeholder="Briefly describe how you will achieve the project goals..." style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontFamily: 'inherit' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Requested Budget</label>
                            <input type="text" required placeholder="e.g. $140,000" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Estimated Timeline</label>
                            <input type="text" required placeholder="e.g. 18 Months" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                        </div>
                    </div>

                    <div>
                        <label style={{ fontWeight: 600, display: 'block', marginBottom: 'var(--space-2)' }}>Upload Implementation Plan & Budget Info (PDF)</label>
                        <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)', cursor: 'pointer', backgroundColor: 'var(--bg-main)' }}>
                            <UploadCloud size={32} style={{ margin: '0 auto var(--space-2)' }} />
                            <p>Click to upload or drag and drop</p>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ padding: 'var(--space-3)', fontSize: '1.125rem', marginTop: 'var(--space-4)' }}>
                        Submit Application
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', maxWidth: '1000px', margin: '0 auto' }}>

            <Link to="/ngo/marketplace" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', textDecoration: 'none' }}>
                <ArrowLeft size={16} /> Back to Marketplace
            </Link>

            {/* Header Profile */}
            <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 'var(--space-8)' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                        <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--primary-light)' }}>{project.company}</span>
                        <span style={{ fontSize: '0.75rem', padding: '2px 8px', backgroundColor: 'var(--info-bg)', color: 'var(--info)', borderRadius: 'var(--radius-xl)', fontWeight: 600 }}>{project.theme}</span>
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.1, marginBottom: 'var(--space-6)' }}>
                        {project.title}
                    </h1>

                    <div style={{ display: 'flex', gap: 'var(--space-6)', color: 'var(--text-muted)', fontSize: '1rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Building size={18} /> {project.funding} Commitment</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><MapPin size={18} /> {project.location}</span>
                    </div>
                </div>

                <div style={{ backgroundColor: 'var(--bg-main)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--success)', fontWeight: 700, fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>
                        <Sparkles /> {project.matchScore}% Match
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 'var(--space-6)' }}>You are highly eligible for this CSR grant.</p>
                    <button onClick={() => setIsApplying(true)} className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-3)' }}>
                        Start Application
                    </button>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <Calendar size={12} /> Deadline: {project.deadline}
                    </p>
                </div>
            </div>

            {/* Content Details */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-8)' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                    <section>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>Project Overview</h2>
                        <p style={{ color: 'var(--text-main)', lineHeight: 1.6 }}>{project.description}</p>
                    </section>

                    <section>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>Expected Deliverables & Impact</h2>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {project.expectedDeliverables.map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', color: 'var(--text-main)' }}>
                                    <Target size={20} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div>
                    <section className="card" style={{ backgroundColor: 'var(--bg-main)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-4)' }}>Eligibility Criteria</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {project.eligibility.map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                    <CheckCircle2 size={16} style={{ color: 'var(--success)', flexShrink: 0, marginTop: '2px' }} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

            </div>

        </div>
    );
}
