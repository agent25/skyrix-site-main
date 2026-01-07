"use client";

import React from 'react';

const HowItWorks: React.FC = () => {
    const steps = [
        { num: '01', title: 'Initialize', desc: 'Select modules and deploy the Skyrix Core for your business.' },
        { num: '02', title: 'Configure', desc: 'Upload menu, set pricing, and define staff roles.' },
        { num: '03', title: 'Launch', desc: 'Generate QR codes and start accepting digital orders.' },
        { num: '04', title: 'Scale', desc: 'Connect Delivery and AI modules as you grow.' }
    ];

    return (
        <section className="container how-it-works-container" style={{ marginBottom: '140px' }}>
            <div className="section-header" style={{ textAlign: 'center', marginBottom: '80px' }}>
                <div className="mono" style={{ color: 'var(--primary)' }}>Process</div>
                <h2 className="section-title" style={{ fontSize: '48px', textTransform: 'uppercase' }}>How It Works</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '16px auto 0' }}>
                    From zero to fully digital in four steps.
                </p>
            </div>

            <div className="steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                {steps.map((s, i) => (
                    <div key={i} className="glass-card step-card" style={{ textAlign: 'center', padding: '48px 32px', position: 'relative', overflow: 'hidden' }}>
                        <div style={{
                            fontSize: '60px',
                            fontWeight: 900,
                            color: 'rgba(255, 140, 0, 0.05)',
                            position: 'absolute',
                            top: '10px',
                            right: '20px',
                            fontFamily: 'var(--font-outfit)'
                        }}>{s.num}</div>
                        <h5 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--primary)', position: 'relative' }}>{s.title}</h5>
                        <p style={{ color: 'var(--text-muted)', fontSize: '15px', position: 'relative' }}>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
