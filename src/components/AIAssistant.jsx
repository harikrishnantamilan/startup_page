import React, { useState } from 'react';

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', text: 'Hello founder! I can help you validate your idea, find investors, or navigate legal compliance. What do you need help with today?' }
    ]);
    const [inputValue, setInputValue] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        setMessages([...messages, { role: 'user', text: inputValue }]);
        setInputValue('');

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'assistant', text: "That's a great question. Based on your current progress in Phase 1, I'd suggest focusing on customer interviews first. Have you spoken to at least 10 potential users yet?" }]);
        }, 1000);
    };

    return (
        <>
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #4f46e5, #f97316)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.4)',
                    zIndex: 200,
                    transition: 'transform 0.2s',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)'
                }}
            >
                <span style={{ fontSize: '1.5rem', userSelect: 'none' }}>✨</span>
            </div>

            {isOpen && (
                <div className="glass-panel" style={{
                    position: 'fixed',
                    bottom: '7rem',
                    right: '2rem',
                    width: '350px',
                    height: '500px',
                    zIndex: 200,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    animation: 'fadeIn 0.3s ease-out'
                }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '1.1rem' }}>Founder Intelligence</h3>
                        <span style={{ fontSize: '0.8rem', color: '#4ade80' }}>● Online</span>
                    </div>

                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                padding: '0.75rem',
                                borderRadius: '12px',
                                maxWidth: '80%',
                                fontSize: '0.95rem',
                                lineHeight: 1.4
                            }}>
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask me anything..."
                                style={{
                                    flex: 1,
                                    background: 'rgba(0,0,0,0.2)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '999px',
                                    padding: '0.75rem 1rem',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                            <button type="submit" className="glass-btn btn-primary" style={{ padding: '0.5rem 1rem' }}>→</button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};

export default AIAssistant;
