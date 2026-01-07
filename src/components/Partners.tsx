"use client";

import React from 'react';

const Partners: React.FC = () => {
    const partners = [
        'BALCON', 'STRIPE', 'IDRAM', 'ARCA', 'TELLCELL', 'GLOVO', 'YANDEX'
    ];

    return (
        <section className="container partners-container" style={{ textAlign: 'center', marginBottom: '120px', overflow: 'hidden', position: 'relative' }}>
            <div className="mono" style={{ marginBottom: '40px', color: 'var(--primary)' }}>Trusted Integrations</div>

            <div className="marquee-wrapper" style={{ display: 'flex', width: '100%', overflow: 'hidden' }}>
                <div className="marquee-content" style={{
                    display: 'flex',
                    gap: '80px',
                    animation: 'scroll 30s linear infinite',
                    padding: '20px 0'
                }}>
                    {[...partners, ...partners].map((p, i) => (
                        <div key={i} className="partner-item" style={{
                            fontSize: '28px',
                            fontWeight: 900,
                            color: 'var(--text-muted)',
                            letterSpacing: '4px',
                            whiteSpace: 'nowrap',
                            opacity: 0.4,
                            transition: 'all 0.3s'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.opacity = '1';
                                e.currentTarget.style.color = 'var(--primary)';
                                e.currentTarget.style.textShadow = '0 0 20px var(--primary)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.opacity = '0.4';
                                e.currentTarget.style.color = 'var(--text-muted)';
                                e.currentTarget.style.textShadow = 'none';
                            }}
                        >
                            {p}
                        </div>
                    ))}
                </div>
            </div>

            {/* Fades */}
            <div className="fade-edge fade-left" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '150px', zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(to right, var(--bg-deep), transparent)' }} />
            <div className="fade-edge fade-right" style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '150px', zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(to left, var(--bg-deep), transparent)' }} />
        </section>
    );
};

export default Partners;
