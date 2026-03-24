import React, { useState } from 'react';
import { Search, MapPin, Building, Calendar, Target, Sparkles, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_OPPORTUNITIES = [
    {
        id: 'opp-1',
        company: 'TechNova Solutions',
        title: 'Digital Literacy for Rural Schools',
        funding: '$150,000',
        deadline: 'Oct 30, 2026',
        location: 'Pan-India',
        theme: 'Education',
        matchScore: 94,
        matchReasons: ['Highly aligned with your past digital literacy projects', 'Capacity matches $150k bracket'],
    },
    {
        id: 'opp-2',
        company: 'GreenEarth Corp',
        title: 'Precision Agriculture Training',
        funding: '$85,000',
        deadline: 'Nov 15, 2026',
        location: 'Maharashtra',
        theme: 'Environment',
        matchScore: 78,
        matchReasons: ['Secondary focus area alignment', 'Location match is partial'],
    },
    {
        id: 'opp-3',
        company: 'GlobalBank Foundation',
        title: 'Women Micro-Entrepreneurs Fund',
        funding: '$250,000',
        deadline: 'Dec 01, 2026',
        location: 'South Asia',
        theme: 'Economic Empowerment',
        matchScore: 45,
        matchReasons: ['Scale exceeds current capacity', 'Theme is outside primary focus'],
    }
];

export default function NgoMarketplace() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {/* Header & Search */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>CSR Marketplace</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Discover and apply for funding opportunities curated for your impact goals.</p>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search opportunities..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ width: '100%', padding: 'var(--space-2) var(--space-4) var(--space-2) 36px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', outline: 'none' }}
                        />
                    </div>
                    <button className="btn btn-outline" style={{ padding: 'var(--space-2) var(--space-4)' }}>
                        <Filter size={18} /> Filters
                    </button>
                </div>
            </div>

            {/* Opportunity Cards */}
            <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                {MOCK_OPPORTUNITIES.map((opp) => (
                    <div key={opp.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-light)' }}>
                                    {opp.company}
                                </span>
                                <span style={{ fontSize: '0.75rem', padding: '2px 8px', backgroundColor: 'var(--info-bg)', color: 'var(--info)', borderRadius: 'var(--radius-xl)', fontWeight: 600 }}>
                                    {opp.theme}
                                </span>
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-4)' }}>
                                {opp.title}
                            </h3>

                            <div style={{ display: 'flex', gap: 'var(--space-6)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Building size={16} /> {opp.funding}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><MapPin size={16} /> {opp.location}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Calendar size={16} /> Due {opp.deadline}</span>
                            </div>
                        </div>

                        {/* Smart Score & Action */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginLeft: 'var(--space-8)', width: '200px' }}>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)',
                                backgroundColor: opp.matchScore > 80 ? 'var(--success-bg)' : opp.matchScore > 60 ? 'var(--warning-bg)' : 'var(--danger-bg)',
                                color: opp.matchScore > 80 ? 'var(--success)' : opp.matchScore > 60 ? 'var(--warning)' : 'var(--danger)',
                                padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', fontWeight: 600
                            }}>
                                <Sparkles size={18} />
                                <span>{opp.matchScore}% Match</span>
                            </div>
                            <Link to={`/ngo/marketplace/${opp.id}`} className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                                View Details
                            </Link>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}
