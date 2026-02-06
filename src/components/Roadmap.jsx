import React from 'react';
import { checklistData } from '../data/checklist_data';

const Roadmap = ({ currentPhaseId, onSelectPhase, completedItems = {} }) => {
    return (
        <div id="roadmap" style={{ padding: '4rem 0', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>The Knowledge Map</h2>

            <div style={{
                display: 'flex',
                overflowX: 'auto',
                gap: '1.5rem',
                padding: '1rem',
                paddingBottom: '2rem',
                scrollbarWidth: 'none' /* Firefox */
            }}>
                {checklistData.map((phase, index) => {
                    const isActive = currentPhaseId === phase.id;
                    const itemsDone = phase.items.filter(i => completedItems[i.id]).length;
                    const progress = Math.round((itemsDone / phase.items.length) * 100);

                    return (
                        <div
                            key={phase.id}
                            onClick={() => onSelectPhase(phase.id)}
                            className="glass-panel"
                            style={{
                                minWidth: '300px',
                                padding: '2rem',
                                cursor: 'pointer',
                                border: isActive ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                background: isActive ? 'rgba(79, 70, 229, 0.1)' : 'var(--bg-card)',
                                transform: isActive ? 'scale(1.05)' : 'scale(1)',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between'
                            }}
                        >
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: 'var(--accent)',
                                    marginBottom: '0.5rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Module {phase.id}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{phase.title.split('—')[1] || phase.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                                    {phase.description}
                                </p>
                            </div>

                            <div style={{ marginTop: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                                    <span>Progress</span>
                                    <span>{progress}%</span>
                                </div>
                                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${progress}%`, height: '100%', background: 'var(--success)' }}></div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Roadmap;
