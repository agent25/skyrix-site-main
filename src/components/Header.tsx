"use client";

import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            backdropFilter: 'blur(30px)',
            borderBottom: '2px solid var(--primary)',
            background: 'rgba(10, 10, 15, 0.85)'
        }}>
            <div className="container" style={{
                height: '70px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <Link href="/" style={{
                    fontSize: '22px',
                    fontWeight: 900,
                    color: 'var(--text-main)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    letterSpacing: '1px'
                }}>
                    <span style={{ border: '2px solid var(--primary)', padding: '2px 8px', borderRadius: '4px' }}>SKY</span>
                    <span style={{ color: 'var(--primary)' }}>RIX</span>
                </Link>
                <nav style={{ display: 'flex', gap: '32px' }}>
                    <Link href="#platform" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>Platform</Link>
                    <Link href="#modules" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>Modules</Link>
                    <Link href="#ai" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>AI Cortex</Link>
                </nav>
                <Link href="#" className="btn btn-primary" style={{ padding: '8px 24px', fontSize: '12px', boxShadow: 'none' }}>Log In</Link>
            </div>
        </header>
    );
};

export default Header;
