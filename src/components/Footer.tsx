"use client";

import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
    return (
        <footer className="footer" style={{
            background: '#05050A',
            borderTop: '2px solid var(--primary)',
            padding: '60px 0 40px',
            marginTop: '80px'
        }}>
            <div className="container">
                <div className="footer-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '40px'
                }}>
                    <div className="footer-brand" style={{ gridColumn: 'span 2' }}>
                        <Link href="/" style={{
                            fontSize: '24px',
                            fontWeight: 900,
                            marginBottom: '20px',
                            display: 'block',
                            color: 'white',
                            textDecoration: 'none',
                            letterSpacing: '2px'
                        }}>SKY<span style={{ color: 'var(--primary)' }}>RIX</span></Link>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '400px', fontSize: '14px', lineHeight: '1.6' }}>
                            Next-generation commerce infrastructure. Built for high-speed local economies.
                            Silver standard security. Orange performance.
                        </p>
                    </div>

                    {[
                        { title: 'Platform', links: ['Core', 'Modules', 'Pricing'] },
                        { title: 'Developers', links: ['Documentation', 'API Reference', 'Status'] },
                        { title: 'Connect', links: ['Twitter', 'GitHub', 'Discord'] }
                    ].map((col, i) => (
                        <div key={i} className="footer-col">
                            <h4 style={{
                                fontSize: '10px',
                                textTransform: 'uppercase',
                                letterSpacing: '4px',
                                color: 'var(--primary)',
                                marginBottom: '20px'
                            }}>{col.title}</h4>
                            {col.links.map((link, j) => (
                                <Link key={j} href="#" style={{
                                    display: 'block',
                                    color: 'var(--silver)',
                                    textDecoration: 'none',
                                    marginBottom: '12px',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    transition: 'all 0.2s'
                                }}>{link}</Link>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="footer-bottom" style={{
                    marginTop: '60px',
                    borderTop: '1px solid rgba(192, 192, 192, 0.05)',
                    paddingTop: '32px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '2px'
                }}>
                    <div>&copy; 2025 Skyrix Operating System</div>
                    <div style={{ color: 'var(--primary)' }}>SYSTEM_STATUS: NOMINAL</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
