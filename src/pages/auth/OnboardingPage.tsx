import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import '../../components/layout.css';

const steps = {
    ngo: ['Organization Details', 'Impact Focus', 'Verification'],
    corporate: ['Company Profile', 'CSR Strategy', 'Matching Preferences']
};

export default function OnboardingPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const role = (searchParams.get('role') as 'ngo' | 'corporate') || 'corporate';
    const roleSteps = steps[role];

    const [currentStep, setCurrentStep] = useState(0);

    const handleNext = () => {
        if (currentStep < roleSteps.length - 1) {
            setCurrentStep(curr => curr + 1);
        } else {
            // Complete onboarding and redirect to dashboard
            navigate(`/${role}/dashboard`);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(curr => curr - 1);
        }
    };

    const renderStepContent = () => {
        if (role === 'ngo') {
            switch (currentStep) {
                case 0:
                    return (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Legal Organization Name</label>
                                <input type="text" className="form-input" placeholder="Organization name" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)' }} />
                            </div>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Registration Number</label>
                                <input type="text" className="form-input" placeholder="e.g. 12A/80G" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)' }} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                                <div>
                                    <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Year Founded</label>
                                    <input type="number" className="form-input" placeholder="YYYY" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)' }} />
                                </div>
                                <div>
                                    <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Team Size</label>
                                    <select className="form-input" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)', backgroundColor: 'white' }}>
                                        <option>1-10</option>
                                        <option>11-50</option>
                                        <option>50+</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    );
                case 1:
                    return (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Primary Focus Areas (Select multiple)</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                                    {['Education', 'Healthcare', 'Environment', 'Women Empowerment', 'Rural Development'].map(area => (
                                        <span key={area} style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', fontSize: '0.875rem', cursor: 'pointer' }}>
                                            {area}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Annual Budget (approx)</label>
                                <input type="text" className="form-input" placeholder="$" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)' }} />
                            </div>
                        </div>
                    );
                case 2:
                    return (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', textAlign: 'center' }}>
                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
                                <CheckCircle2 size={64} style={{ color: 'var(--success)' }} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Ready for Verification</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Upload your latest audit reports and 80G certificate in the dashboard to complete your profile verification.</p>
                        </div>
                    );
                default: return null;
            }
        } else {
            // Corporate Onboarding
            switch (currentStep) {
                case 0:
                    return (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Company Name</label>
                                <input type="text" className="form-input" placeholder="Company name" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)' }} />
                            </div>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Industry</label>
                                <select className="form-input" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)', backgroundColor: 'white' }}>
                                    <option>Technology</option>
                                    <option>Finance</option>
                                    <option>Manufacturing</option>
                                    <option>Healthcare</option>
                                </select>
                            </div>
                        </div>
                    );
                case 1:
                    return (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Annual CSR Budget</label>
                                <input type="text" className="form-input" placeholder="e.g. $500,000" style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: 'var(--space-2)' }} />
                            </div>
                            <div>
                                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Preferred CSR Themes (Select multiple)</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                                    {['Education', 'Healthcare', 'Environment', 'Women Empowerment', 'Rural Development'].map(area => (
                                        <span key={area} style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', fontSize: '0.875rem', cursor: 'pointer' }}>
                                            {area}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                case 2:
                    return (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', textAlign: 'center' }}>
                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
                                <CheckCircle2 size={64} style={{ color: 'var(--success)' }} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Ready to Deploy Capital</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Your dashboard is ready. Let's find credible NGOs to partner with.</p>
                        </div>
                    );
                default: return null;
            }
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--bg-main)' }}>
            {/* Onboarding Sidebar */}
            <div style={{ width: '300px', backgroundColor: 'var(--primary)', color: 'white', padding: 'var(--space-8)' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--space-8)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    ImpactBridge
                </h1>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    {roleSteps.map((step, index) => {
                        const isCompleted = index < currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', opacity: isCompleted || isCurrent ? 1 : 0.5 }}>
                                <div style={{
                                    width: '24px', height: '24px', borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    backgroundColor: isCompleted ? 'var(--success)' : isCurrent ? 'white' : 'transparent',
                                    color: isCompleted ? 'white' : isCurrent ? 'var(--primary)' : 'white',
                                    border: isCompleted || isCurrent ? 'none' : '1px solid white',
                                    fontSize: '0.875rem', fontWeight: 600
                                }}>
                                    {isCompleted ? <CheckCircle2 size={16} /> : index + 1}
                                </div>
                                <span style={{ fontWeight: isCurrent ? 600 : 400 }}>{step}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: 'var(--space-12)', display: 'flex', flexDirection: 'column', alignItems: 'center', overflowY: 'auto' }}>
                <div style={{ width: '100%', maxWidth: '600px', flex: 1, display: 'flex', flexDirection: 'column' }}>

                    <div style={{ marginBottom: 'var(--space-8)' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>
                            {roleSteps[currentStep]}
                        </h2>
                        <p style={{ color: 'var(--text-muted)' }}>
                            {role === 'ngo' ? 'Help us match you with the right corporate partners.' : 'Tell us about your CSR goals to find the best NGO partners.'}
                        </p>
                    </div>

                    <div style={{ backgroundColor: 'var(--surface)', padding: 'var(--space-8)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)', flex: 1 }}>
                        {renderStepContent()}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-6) 0', marginTop: 'auto' }}>
                        <button
                            onClick={handleBack}
                            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', visibility: currentStep > 0 ? 'visible' : 'hidden', padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-md)' }}
                            className="btn-outline"
                        >
                            <ArrowLeft size={16} /> Back
                        </button>
                        <button
                            onClick={handleNext}
                            className="btn btn-primary"
                        >
                            {currentStep === roleSteps.length - 1 ? 'Go to Dashboard' : 'Continue'} <ChevronRight size={16} />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
