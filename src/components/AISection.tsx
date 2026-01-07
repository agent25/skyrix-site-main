"use client";

import React from 'react';
import { useSelection } from '@/context/SelectionContext';

const AISection: React.FC = () => {
    const { toggleItem, isItemSelected } = useSelection();
    return (
        <section id="ai" className="container ai-section-container" style={{ margin: '180px auto' }}>
            <div className="ai-card" style={{
                position: 'relative',
                padding: '100px 80px',
                borderRadius: '8px',
                background: '#0F0F1A',
                border: '1px solid var(--border-glass)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '60px',
                boxShadow: '0 0 100px rgba(0,0,0,0.5)'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '-20%',
                    right: '-10%',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(255, 140, 0, 0.1) 0%, transparent 70%)',
                    pointerEvents: 'none'
                }} />

                <div className="ai-content" style={{ maxWidth: '540px', position: 'relative', zIndex: 2 }}>
                    <div className="ai-tagline" style={{
                        color: 'var(--primary)',
                        fontSize: '11px',
                        fontWeight: 900,
                        letterSpacing: '4px',
                        display: 'block',
                        marginBottom: '32px'
                    }}>{'>>'} CORTEX ACTIVE_SCAN</div>
                    <h2 className="ai-title" style={{ fontSize: '56px', marginBottom: '24px', textTransform: 'uppercase', lineHeight: '1' }}>Predictive <br /><span style={{ color: 'var(--secondary)' }}>Analytics</span></h2>
                    <p className="ai-desc" style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '19px', fontWeight: 400 }}>
                        Real-time demand forecasting. Stock-out prevention. Automated order buffering.
                        The engine that never stops.
                    </p>
                    <button
                        className={`btn ai-btn ${isItemSelected('ai-cortex') ? 'btn-glass' : 'btn-primary'}`}
                        style={{ padding: '20px 50px' }}
                        onClick={() => toggleItem({ id: 'ai-cortex', name: 'AI Cortex Node' })}
                    >
                        {isItemSelected('ai-cortex') ? 'Selected ✓' : 'Connect Cortex'}
                    </button>
                </div>

                <div className="ai-visual-wrapper" style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
                    <div className="ai-visual" style={{
                        width: '320px',
                        height: '320px',
                        border: '2px solid var(--secondary)',
                        position: 'relative',
                        animation: 'pulse-border 2s infinite ease-in-out'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '80%',
                            height: '80%',
                            background: 'var(--primary)',
                            opacity: 0.1,
                            animation: 'glitch 4s infinite'
                        }} />
                        <div style={{
                            position: 'absolute',
                            bottom: '20px',
                            right: '20px',
                            color: 'var(--secondary)',
                            fontFamily: 'monospace',
                            fontSize: '10px'
                        }}>STATUS: OPTIMIZING</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AISection;
