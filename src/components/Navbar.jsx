import React from 'react';

const Navbar = () => {
    return (
        <nav className="glass-panel" style={{
            position: 'fixed',
            top: '1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: '1200px',
            zIndex: 100,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.75rem 2rem'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: 'linear-gradient(135deg, #4f46e5, #22c55e)' }}></div>
                <span style={{ fontSize: '1.25rem', fontWeight: 'bold', fontFamily: 'Outfit, sans-serif' }}>StartupEcosystem</span>
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
                <a href="#roadmap" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Roadmap</a>
                <a href="#checklist" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Checklist</a>
                <a href="#dashboard" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Dashboard</a>
            </div>

            <button className="glass-btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                Founder Login
            </button>
        </nav>
    );
};

export default Navbar;
