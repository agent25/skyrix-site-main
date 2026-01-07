"use client";

import React from 'react';

const CoreArchitecture: React.FC = () => {
    return (
        <section id="platform" className="container section-container" style={{ margin: '140px auto' }}>
            <div className="glass-card arch-grid" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center',
                padding: '60px',
                borderRadius: '16px',
                border: '2px solid rgba(192, 192, 192, 0.1)'
            }}>
                <div className="arch-content">
                    <div className="mono" style={{ marginBottom: '20px', color: 'var(--primary)' }}>SYSTEM ARCHITECTURE</div>
                    <h2 className="arch-title" style={{ fontSize: '48px', marginBottom: '24px', textTransform: 'uppercase' }}>A Unified Core</h2>
                    <p style={{ marginBottom: '32px', color: 'var(--text-muted)', fontSize: '18px' }}>
                        Skyrix isn't just an app. It's an ecosystem. The Core handles identity, security, and data flow, while specialized modules snap in to handle specific business logic.
                    </p>
                    <ul style={{ listStyle: 'none', color: 'var(--text-muted)', padding: 0 }}>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                            <span><strong>Identity Protocol</strong> — Single sign-on for all staff.</span>
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                            <span><strong>Data Bus</strong> — Real-time sync between POS and Web.</span>
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                            <span><strong>Modular Scale</strong> — Add features only when you need them.</span>
                        </li>
                    </ul>
                </div>

                <div className="arch-visual" style={{
                    aspectRatio: '1/1',
                    background: 'radial-gradient(circle at center, rgba(255, 140, 0, 0.1) 0%, transparent 70%)',
                    borderRadius: '16px',
                    border: '1px solid var(--border-glass)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    {/* Orbit 1 */}
                    <div className="orbit o1" style={{
                        position: 'absolute',
                        border: '1px solid rgba(255, 140, 0, 0.3)',
                        borderRadius: '0%', // Square orbits for "sporty" look
                        width: '180px',
                        height: '180px',
                        animation: 'spin 15s linear infinite'
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            background: 'var(--primary)',
                            position: 'absolute',
                            top: 0,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            boxShadow: '0 0 20px var(--primary)'
                        }} />
                    </div>

                    {/* Orbit 2 */}
                    <div className="orbit o2" style={{
                        position: 'absolute',
                        border: '1px solid rgba(135, 206, 235, 0.3)',
                        borderRadius: '0%',
                        width: '320px',
                        height: '320px',
                        animation: 'spin 25s linear infinite reverse'
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            background: 'var(--secondary)',
                            position: 'absolute',
                            bottom: 0,
                            right: '50%',
                            transform: 'translate(50%, 50%)',
                            boxShadow: '0 0 20px var(--secondary)'
                        }} />
                    </div>

                    <div className="core-center" style={{
                        width: '100px',
                        height: '100px',
                        background: 'var(--primary)',
                        borderRadius: '4px',
                        transform: 'rotate(45deg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                        boxShadow: '0 0 40px rgba(255, 140, 0, 0.4)'
                    }}>
                        <div style={{ transform: 'rotate(-45deg)', color: 'black', fontWeight: 900, fontSize: '14px' }}>X-CORE</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CoreArchitecture;
