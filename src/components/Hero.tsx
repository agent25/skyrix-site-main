"use client";

import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="hero" style={{
            padding: '160px 0 100px',
            textAlign: 'center', // Center aligned as in concept
            position: 'relative'
        }}>
            <div className="container">
                <div className="hero-tags" style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
                    <span className="tag" style={{
                        padding: '6px 12px',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '99px',
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        backdropFilter: 'blur(10px)'
                    }}>v2.0 Stable</span>
                    <span className="tag" style={{
                        padding: '6px 12px',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '99px',
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        backdropFilter: 'blur(10px)'
                    }}>System Online</span>
                </div>

                <h1 className="hero-title" style={{
                    fontSize: '72px',
                    lineHeight: '1.05',
                    letterSpacing: '-2px',
                    marginBottom: '32px',
                    fontWeight: 800,
                    textTransform: 'uppercase'
                }}>
                    The Operating System <br className="desktop-only" />
                    <span className="text-gradient">For Commerce</span>
                </h1>

                <p className="hero-description" style={{
                    fontSize: '22px',
                    color: 'var(--text-muted)',
                    maxWidth: '640px',
                    margin: '0 auto 48px',
                    fontWeight: 300,
                    lineHeight: '1.6'
                }}>
                    A unified infrastructure for restaurants, retail, and local delivery. <br className="desktop-only" />
                    Deploy modular nodes. Integrate instantly. Scale without limits.
                </p>

                <div className="hero-btns" style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                    <button className="btn btn-primary">Initialize Core</button>
                    <button className="btn btn-glass">Explore Documentation</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
