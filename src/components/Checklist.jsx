import React from 'react';
import { checklistData } from '../data/checklist_data';

const Checklist = ({ activePhaseId, completedItems, toggleItem }) => {
    const phase = checklistData.find(p => p.id === activePhaseId);

    if (!phase) return null;

    return (
        <div id="checklist" style={{
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '2rem',
            minHeight: '600px',
            position: 'relative' // For absolute positioning decorations if needed
        }}>
            <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{phase.title}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{phase.description}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--primary)' }}>
                        {phase.items.filter(i => completedItems[i.id]).length}
                        <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>/{phase.items.length}</span>
                    </span>
                </div>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {phase.items.map(item => {
                    const isDone = !!completedItems[item.id];
                    return (
                        <div
                            key={item.id}
                            onClick={() => toggleItem(item.id)}
                            className="glass-panel"
                            style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '1rem',
                                padding: '1.25rem',
                                cursor: 'pointer',
                                background: isDone ? 'rgba(34, 197, 94, 0.05)' : 'var(--bg-card)',
                                borderColor: isDone ? 'var(--success)' : 'var(--glass-border)',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <div style={{
                                minWidth: '24px',
                                height: '24px',
                                borderRadius: '6px',
                                border: isDone ? 'none' : '2px solid var(--text-muted)',
                                background: isDone ? 'var(--success)' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginTop: '4px'
                            }}>
                                {isDone && <span style={{ color: 'white', fontWeight: 'bold' }}>✓</span>}
                            </div>

                            <div style={{ flex: 1 }}>
                                <div style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    marginBottom: '0.25rem',
                                    textDecoration: isDone ? 'line-through' : 'none',
                                    color: isDone ? 'var(--text-muted)' : 'var(--text-main)'
                                }}>
                                    {item.title}
                                </div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                                    {item.description}
                                </div>
                                {item.details && item.details.length > 0 && !isDone && (
                                    <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        {item.details.map((detail, idx) => (
                                            <li key={idx} style={{ marginBottom: '0.2rem' }}>{detail}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Checklist;
