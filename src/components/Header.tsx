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
                    <img src="/logo.svg" alt="Skyrix Logo" style={{ width: '200px' }} />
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
