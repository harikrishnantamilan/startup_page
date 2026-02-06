import React from 'react';

const Hero = ({ onStart }) => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 2rem',
            paddingTop: '80px', // Compensate for fixed navbar
            position: 'relative'
        }}>
            {/* Background decoration */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '60vw',
                height: '60vw',
                background: 'radial-gradient(circle, rgba(79, 70, 229, 0.2) 0%, transparent 70%)',
                zIndex: -1
            }}></div>

            <div className="animate-fade-in">
                <span style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    borderRadius: '9999px',
                    background: 'rgba(34, 197, 94, 0.1)',
                    color: '#4ade80',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    marginBottom: '1.5rem',
                    border: '1px solid rgba(34, 197, 94, 0.2)'
                }}>
                    Updated for 2026 Ecosystem
                </span>

                <h1 style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                    marginBottom: '1.5rem',
                    maxWidth: '900px',
                    letterSpacing: '-0.02em'
                }}>
                    Build Your Startup <br />
                    <span className="text-gradient">The Right Way.</span>
                </h1>

                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-muted)',
                    marginBottom: '3rem',
                    maxWidth: '600px',
                    lineHeight: 1.6
                }}>
                    A complete, mistake-proof startup roadmap used by world-class founders.
                    From raw idea to scalable exit.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button onClick={onStart} className="glass-btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                        Start the Journey
                    </button>
                    <button className="glass-btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                        View Framework
                    </button>
                </div>
            </div>

            {/* Stats/Social Proof */}
            <div style={{
                marginTop: '6rem',
                display: 'flex',
                gap: '4rem',
                opacity: 0.7
            }} className="glass-panel"
            // Reuse glass style but override padding
            >
                <div style={{ padding: '1.5rem 2.5rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>A-Z</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Complete Framework</div>
                </div>
                <div style={{ padding: '1.5rem 2.5rem', textAlign: 'center', borderLeft: '1px solid var(--glass-border)' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>19</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Knowledge Modules</div>
                </div>
                <div style={{ padding: '1.5rem 2.5rem', textAlign: 'center', borderLeft: '1px solid var(--glass-border)' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>Focus</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Founder Health</div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
