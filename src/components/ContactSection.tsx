"use client";

import React from 'react';

const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="container contact-section-container" style={{ marginBottom: '160px' }}>
            <div className="glass-card contact-card" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', padding: '80px 40px', position: 'relative' }}>
                <div className="mono" style={{ marginBottom: '20px', color: 'var(--primary)' }}>Contact</div>
                <h2 className="contact-title" style={{ fontSize: '56px', marginBottom: '16px', textTransform: 'uppercase' }}>Request <span className="text-gradient">Access</span></h2>
                <p className="contact-desc" style={{ color: 'var(--text-muted)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 48px' }}>
                    Skyrix is currently in limited release. <br /> Contact us to schedule a demo.
                </p>

                <div className="contact-form" style={{ display: 'grid', gap: '16px', maxWidth: '440px', margin: '0 auto' }}>
                    <input
                        type="email"
                        placeholder="Work Email"
                        style={{
                            width: '100%',
                            padding: '20px',
                            background: '#0a0a0f',
                            border: '2px solid var(--border-glass)',
                            color: '#fff',
                            borderRadius: '8px',
                            outline: 'none',
                            fontSize: '16px',
                            transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-glass)'}
                    />
                    <button className="btn btn-primary" style={{ width: '100%', padding: '20px' }}>Request Demo</button>

                    <div style={{ marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
                        or email us directly at <a href="mailto:business@skyrix.app" style={{ color: 'var(--secondary)', textDecoration: 'none', fontWeight: 700 }}>business@skyrix.app</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
