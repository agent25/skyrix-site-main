"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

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
                    letterSpacing: '1px',
                    zIndex: 101
                }}>
                    <img src="/logo.svg" alt="Skyrix Logo" style={{ width: '160px' }} />
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: 'flex', gap: '32px' }}>
                    <Link href="#platform" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>Platform</Link>
                    <Link href="#modules" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>Modules</Link>
                    <Link href="#ai" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>AI Cortex</Link>
                </nav>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link href="#" className="btn btn-primary desktop-nav" style={{ padding: '8px 24px', fontSize: '12px', boxShadow: 'none' }}>Log In</Link>

                    {/* Burger Button */}
                    <button
                        onClick={toggleMenu}
                        style={{
                            display: 'none',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            flexDirection: 'column',
                            gap: '6px',
                            zIndex: 101,
                            padding: '10px'
                        }}
                        className="burger-btn"
                    >
                        <span style={{ width: '24px', height: '2px', background: 'var(--primary)', transition: '0.3s', transform: isMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none' }}></span>
                        <span style={{ width: '24px', height: '2px', background: 'var(--primary)', transition: '0.3s', opacity: isMenuOpen ? 0 : 1 }}></span>
                        <span style={{ width: '24px', height: '2px', background: 'var(--primary)', transition: '0.3s', transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -7px)' : 'none' }}></span>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100vh',
                    background: 'var(--bg-deep)',
                    zIndex: 100,
                    display: isMenuOpen ? 'flex' : 'none',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '40px'
                }}>
                    <Link href="#platform" onClick={toggleMenu} style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '24px', fontWeight: 800, textTransform: 'uppercase' }}>Platform</Link>
                    <Link href="#modules" onClick={toggleMenu} style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '24px', fontWeight: 800, textTransform: 'uppercase' }}>Modules</Link>
                    <Link href="#ai" onClick={toggleMenu} style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '24px', fontWeight: 800, textTransform: 'uppercase' }}>AI Cortex</Link>
                    <Link href="#" onClick={toggleMenu} className="btn btn-primary" style={{ padding: '16px 48px' }}>Log In</Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
