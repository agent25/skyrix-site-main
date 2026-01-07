"use client";

import React from 'react';

const Partners: React.FC = () => {
    const partners = [
        'BALCON', 'STRIPE', 'IDRAM', 'ARCA', 'TELLCELL', 'GLOVO', 'YANDEX'
    ];

    return (
        <section className="partners-section" style={{ margin: '40px 0', overflow: 'hidden' }}>
            <div className="marquee-container" style={{
                position: 'relative',
                background: '#000', // Чистый черный для идеального Color Dodge
                padding: '25px 0',
                display: 'flex',
                alignItems: 'center',
                // Маска для затухания по краям
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
                maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
            }}>
                {/* 1. Единственная строка имен */}
                <div className="marquee-content" style={{
                    display: 'flex',
                    gap: '100px',
                    animation: 'scroll 60s linear infinite',
                }}>
                    {[...partners, ...partners].map((p, i) => (
                        <div key={i} className="partner-item" style={{
                            fontSize: '24px',
                            fontWeight: 900,
                            color: '#222', // Тускло-серый, почти сливающийся с черным
                            letterSpacing: '4px',
                            whiteSpace: 'nowrap',
                            textTransform: 'uppercase'
                        }}>
                            {p}
                        </div>
                    ))}
                </div>

                {/* 2. Слой "Прожектор" (Color Dodge) */}
                {/* Этот слой подсвечивает ТОЛЬКО буквы, проходящие через центр */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle at center, var(--primary) 0%, transparent 60%)',
                    pointerEvents: 'none',
                    mixBlendMode: 'color-dodge',
                    zIndex: 5
                }} />

                {/* Дополнительный легкий блик для объема букв */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle at center, rgba(255, 140, 0, 0.3) 0%, transparent 50%)',
                    pointerEvents: 'none',
                    mixBlendMode: 'screen',
                    zIndex: 6,
                    opacity: 0.4
                }} />
            </div>
        </section>
    );
};

export default Partners;
