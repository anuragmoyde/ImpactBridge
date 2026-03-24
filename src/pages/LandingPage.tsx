import React from 'react';
import { Link } from 'react-router-dom';
import { Handshake, Target, BarChart3, LineChart, Globe, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import '../components/layout.css';

export default function LandingPage() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section" style={{ padding: 'var(--space-16) var(--space-8)', textAlign: 'center', background: 'linear-gradient(180deg, var(--surface) 0%, transparent 100%)' }}>
                <div className="hero-badge animate-slide-up" style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 12px', borderRadius: 'full', backgroundColor: 'var(--info-bg)', color: 'var(--info)', fontWeight: 600, fontSize: '0.875rem', marginBottom: 'var(--space-6)' }}>
                    ✨ Now tracking $50M+ in active CSR capital
                </div>
                <h1 className="hero-title animate-slide-up" style={{ animationDelay: '100ms', fontSize: '3.5rem', fontWeight: 800, color: 'var(--primary)', maxWidth: '900px', margin: '0 auto var(--space-6)', lineHeight: 1.1 }}>
                    Building the Infrastructure for Smarter <span style={{ color: 'var(--accent)' }}>CSR & Social Impact</span>
                </h1>
                <p className="hero-subtitle animate-slide-up" style={{ animationDelay: '200ms', fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '750px', margin: '0 auto var(--space-8)', lineHeight: 1.6 }}>
                    ImpactBridge simplifies CSR discovery, funding, and impact management. Connect with credible NGOs, deploy capital efficiently, and track real-time outcomes on a single intelligent platform.
                </p>
                <div className="hero-actions animate-slide-up" style={{ animationDelay: '300ms', display: 'flex', gap: 'var(--space-4)', justifyContent: 'center' }}>
                    <Link to="/signup?role=ngo" className="btn btn-primary" style={{ padding: 'var(--space-4) var(--space-8)', fontSize: '1.125rem' }}>
                        Join as NGO
                    </Link>
                    <Link to="/signup?role=corporate" className="btn btn-outline" style={{ padding: 'var(--space-4) var(--space-8)', fontSize: '1.125rem' }}>
                        Join as Corporate
                    </Link>
                </div>

                {/* Abstract Hero Image/Dashboard Preview */}
                <div className="hero-visual animate-slide-up" style={{ animationDelay: '400ms', marginTop: 'var(--space-16)', maxWidth: '1200px', margin: 'var(--space-16) auto 0', position: 'relative' }}>
                    {/* Overlaid Hero Image/Dashboard Preview */}
                    <img
                        src="/hero-image.jpg"
                        alt="ImpactBridge Dashboard Interface"
                        style={{ width: '100%', borderRadius: 'var(--radius-xl)', objectFit: 'cover', height: '600px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: '1px solid var(--border)' }}
                    />
                    {/* Overlay Stats Card */}
                    <div style={{ position: 'absolute', bottom: '-24px', right: '48px', backgroundColor: 'var(--bg-main)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)', display: 'flex', gap: 'var(--space-8)', border: '1px solid var(--border)' }}>
                        <div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>Active Projects</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>2,450+</div>
                        </div>
                        <div style={{ width: '1px', backgroundColor: 'var(--border)' }}></div>
                        <div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>Verified NGOs</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>850+</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Opportunities Section */}
            <section id="opportunities" style={{ padding: 'var(--space-20) var(--space-8)', backgroundColor: 'var(--surface)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <span style={{ color: 'var(--info)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.875rem' }}>Active Funding</span>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginTop: 'var(--space-2)' }}>Discover Live Opportunities</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: 'var(--space-4) auto 0' }}>Explore trending CSR initiatives actively seeking credible NGO partners.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-6)' }}>
                        {/* Opportunity 1 */}
                        <div className="card" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                                <span style={{ backgroundColor: 'var(--accent)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>EDUCATION</span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>3 days left</span>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>STEM Labs in Rural Schools</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)', flex: 1 }}>Seeking partners to deploy 50 computer labs in tier-3 cities across Maharashtra and Gujarat.</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Grant Size</div>
                                    <div style={{ fontWeight: 700, color: 'var(--primary)' }}>$150,000 - $300,000</div>
                                </div>
                                <Link to="/signup?role=ngo" style={{ color: 'var(--info)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Apply <ArrowRight size={16} /></Link>
                            </div>
                        </div>

                        {/* Opportunity 2 */}
                        <div className="card" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                                <span style={{ backgroundColor: 'var(--info)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>HEALTHCARE</span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>12 days left</span>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Maternal Health Clinics</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)', flex: 1 }}>Funding for mobile health clinics focusing on prenatal care in underserved regions of Rajasthan.</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Grant Size</div>
                                    <div style={{ fontWeight: 700, color: 'var(--primary)' }}>$200,000</div>
                                </div>
                                <Link to="/signup?role=ngo" style={{ color: 'var(--info)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Apply <ArrowRight size={16} /></Link>
                            </div>
                        </div>

                        {/* Opportunity 3 */}
                        <div className="card" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                                <span style={{ backgroundColor: '#8b5cf6', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>ENVIRONMENT</span>
                                <span style={{ color: 'var(--danger)', fontSize: '0.875rem', fontWeight: 600 }}>Closing today</span>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>Urban Afforestation Drive</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)', flex: 1 }}>Corporate mandated plantation of 100,000 native saplings in major metropolitan zones.</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Grant Size</div>
                                    <div style={{ fontWeight: 700, color: 'var(--primary)' }}>$80,000</div>
                                </div>
                                <Link to="/signup?role=ngo" style={{ color: 'var(--info)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Apply <ArrowRight size={16} /></Link>
                            </div>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: 'var(--space-12)' }}>
                        <Link to="/signup" className="btn btn-outline">View All 150+ Opportunities</Link>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="capabilities-section" style={{ padding: 'var(--space-20) var(--space-8)' }}>
                <div className="section-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <span style={{ color: 'var(--info)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.875rem' }}>How It Works</span>
                        <h2 className="section-title" style={{ marginTop: 'var(--space-2)' }}>Seamless execution from discovery to impact</h2>
                    </div>

                    <div className="capabilities-grid">
                        <div className="card capability-card" style={{ borderTop: '4px solid var(--info)' }}>
                            <div className="capability-icon-wrapper">
                                <Target size={24} />
                            </div>
                            <h3 className="problem-title">1. List & Discover</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Corporates publish CSR mandates. Verified NGOs browse the marketplace and submit structured applications.</p>
                        </div>

                        <div className="card capability-card" style={{ borderTop: '4px solid #8b5cf6' }}>
                            <div className="capability-icon-wrapper" style={{ backgroundColor: '#f3e8ff', color: '#8b5cf6' }}>
                                <Handshake size={24} />
                            </div>
                            <h3 className="problem-title">2. Smart Matching</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Our algorithm surfaces the best NGO partners based on geography, focus area, and historic performance scores.</p>
                        </div>

                        <div className="card capability-card" style={{ borderTop: '4px solid var(--accent)' }}>
                            <div className="capability-icon-wrapper" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--accent)' }}>
                                <BarChart3 size={24} />
                            </div>
                            <h3 className="problem-title">3. Track Impact Real-time</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Disburse tranches securely and track beneficiary metrics live on visual dashboards, replacing static spreadsheets.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" style={{ padding: 'var(--space-20) var(--space-8)', backgroundColor: 'var(--surface)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>Simple, transparent pricing</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: 'var(--space-4) auto 0' }}>ImpactBridge is always free for NGOs. Corporates pay a small platform fee based on capital deployed.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-8)', maxWidth: '1100px', margin: '0 auto' }}>
                        {/* NGO Tier */}
                        <div className="card" style={{ padding: 'var(--space-10)', display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>For NGOs</h3>
                            <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary)', margin: 'var(--space-4) 0' }}>FREE</div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)', flex: 1 }}>Full access to the marketplace and reporting tools.</p>
                            <div style={{ backgroundColor: 'var(--surface)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-8)' }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '4px' }}>Optional: Pro Upgrade</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Advanced profile capabilities and priority listing.</p>
                            </div>
                            <Link to="/signup?role=ngo" className="btn btn-outline" style={{ width: '100%', textAlign: 'center' }}>Join for Free</Link>
                        </div>

                        {/* Corporate Tiers Container */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'var(--space-6)', backgroundColor: 'transparent', padding: 0 }}>
                            {/* Growth Tier (Main) */}
                            <div className="card" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column', border: '2px solid var(--info)', position: 'relative', height: '100%' }}>
                                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--info)', color: 'white', padding: '4px 12px', borderRadius: 'full', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>GROWTH (For Corporates)</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Growth</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', margin: 'var(--space-2) 0' }}>₹3,00,000<span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}> / yr</span></div>
                                <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-4)', fontSize: '0.875rem' }}>Advanced matching + impact dashboards.</p>
                                <Link to="/signup?role=corporate" className="btn btn-primary" style={{ width: '100%', textAlign: 'center', marginTop: 'auto' }}>Start Deploying</Link>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                                {/* Starter Tier */}
                                <div className="card" style={{ padding: 'var(--space-6)', flex: 1 }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Starter</h3>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', margin: 'var(--space-2) 0' }}>₹75,000<span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}> / yr</span></div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 0 }}>Basic CSR discovery and project listing.</p>
                                </div>
                                {/* Enterprise Tier */}
                                <div className="card" style={{ padding: 'var(--space-6)', flex: 1 }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Enterprise</h3>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', margin: 'var(--space-2) 0' }}>Custom</div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 'var(--space-2)' }}>End-to-end CSR infrastructure.</p>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        + 0.3% success fee on deployed capital
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section style={{ padding: 'var(--space-16) var(--space-8)', backgroundColor: 'var(--primary)', color: 'var(--text-inverse)', textAlign: 'center', backgroundImage: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.2) 0%, transparent 70%)' }}>
                <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: 'var(--space-6)', color: 'white' }}>Ready to scale your impact?</h2>
                <p style={{ fontSize: '1.25rem', color: 'white', marginBottom: 'var(--space-8)', maxWidth: '600px', margin: '0 auto var(--space-8)' }}>
                    Join the network of verified NGOs and forward-thinking corporates reshaping the future of CSR.
                </p>
                <Link to="/signup" className="btn btn-accent" style={{ padding: 'var(--space-4) var(--space-8)', fontSize: '1.125rem' }}>
                    Get Started for Free
                </Link>
            </section>
        </div>
    );
}
