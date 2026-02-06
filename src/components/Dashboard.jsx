import React from 'react';
import { checklistData } from '../data/checklist_data';

const Dashboard = ({ completedItems }) => {
    // Simple calculation metrics
    const totalItems = checklistData.reduce((acc, phase) => acc + phase.items.length, 0);
    const completedCount = Object.keys(completedItems).filter(k => completedItems[k]).length;
    const progress = Math.round((completedCount / totalItems) * 100);

    // Granular scoring logic
    const getCategoryScore = (prefixes) => {
        let sectionTotal = 0;
        let sectionCompleted = 0;

        checklistData.forEach(phase => {
            if (prefixes.includes(phase.id.charAt(0))) {
                sectionTotal += phase.items.length;
                phase.items.forEach(item => {
                    if (completedItems[item.id]) sectionCompleted++;
                });
            }
        });

        return sectionTotal === 0 ? 0 : Math.round((sectionCompleted / sectionTotal) * 100);
    };

    const ideaScore = getCategoryScore(['A', 'B', 'C', 'D']);
    const complianceScore = getCategoryScore(['K', 'L']);
    const financeScore = getCategoryScore(['G', 'L', 'M', 'N']);

    return (
        <div id="dashboard" style={{ padding: '4rem 2rem', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Founder Intelligence Dashboard</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {/* Main Health Score */}
                    <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', background: 'linear-gradient(145deg, rgba(79, 70, 229, 0.2), rgba(15, 23, 42, 0.6))' }}>
                        <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Ecosystem Readiness</h3>
                        <div style={{
                            width: '150px',
                            height: '150px',
                            borderRadius: '50%',
                            border: `10px solid ${progress > 50 ? 'var(--success)' : 'var(--primary)'}`,
                            margin: '0 auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem',
                            fontWeight: 700,
                            boxShadow: '0 0 20px rgba(79, 70, 229, 0.4)'
                        }}>
                            {progress}%
                        </div>
                        <p style={{ marginTop: '1rem', color: '#4ade80' }}>
                            {progress < 20 ? 'Just Starting' : progress < 50 ? 'Building Foundation' : 'Scaling Up'}
                        </p>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Ecosystem Breakdown</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Idea & Product (A-D)</span>
                                    <span>{ideaScore}%</span>
                                </div>
                                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                                    <div style={{ width: `${ideaScore}%`, height: '100%', background: 'cyan', borderRadius: '4px' }}></div>
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Finance & Funding (G-N)</span>
                                    <span>{financeScore}%</span>
                                </div>
                                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                                    <div style={{ width: `${financeScore}%`, height: '100%', background: 'var(--accent)', borderRadius: '4px' }}></div>
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Legal & Compliance (K)</span>
                                    <span>{complianceScore}%</span>
                                </div>
                                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                                    <div style={{ width: `${complianceScore}%`, height: '100%', background: 'var(--success)', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Pending Critical Actions</h3>
                        <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Complete Market Validation</li>
                            <li style={{ marginBottom: '0.5rem' }}>Define Co-founder Roles</li>
                            <li style={{ marginBottom: '0.5rem' }}>Check Regulatory Sensitivity</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
