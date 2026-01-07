"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [lang, setLang] = useState('ru');

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const LangSwitcher = ({ isMobile = false }) => {
        const [isHovered, setIsHovered] = useState(false);

        const languages = [
            {
                code: 'ru', label: 'Русский', flag: (
                    <svg width="20" height="14" viewBox="0 0 3 2">
                        <rect width="3" height="2" fill="#fff" />
                        <rect width="3" height="1.333" fill="#0039a6" />
                        <rect width="3" height="0.666" fill="#d52b1e" />
                    </svg>
                )
            },
            {
                code: 'am', label: 'Հայերեն', flag: (
                    <svg width="20" height="14" viewBox="0 0 3 2">
                        <rect width="3" height="2" fill="#ffbe00" />
                        <rect width="3" height="1.333" fill="#0033a0" />
                        <rect width="3" height="0.666" fill="#ff4b00" />
                    </svg>
                )
            },
            {
                code: 'en', label: 'English', flag: (
                    <svg width="20" height="14" viewBox="0 0 60 30">
                        <rect width="60" height="30" fill="#012169" />
                        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
                        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
                        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
                        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
                    </svg>
                )
            }
        ];

        const currentLang = languages.find(l => l.code === lang) || languages[0];

        return (
            <div
                style={{ position: 'relative' }}
                onMouseEnter={() => !isMobile && setIsHovered(true)}
                onMouseLeave={() => !isMobile && setIsHovered(false)}
            >
                <div
                    onClick={() => isMobile && setIsHovered(!isHovered)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                        color: 'var(--silver)',
                        fontSize: '12px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        background: 'rgba(255,255,255,0.05)',
                        transition: '0.3s'
                    }}
                >
                    {currentLang.flag}
                    <span style={{ color: 'var(--text-main)' }}>{currentLang.code}</span>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transform: isHovered ? 'rotate(180deg)' : 'none', transition: '0.3s' }}>
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                {isHovered && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        right: 0,
                        paddingTop: '8px', // "Мостик" для предотвращения закрытия при переходе от кнопки к меню
                        zIndex: 1000,
                        animation: 'fadeIn 0.2s ease-out'
                    }}>
                        <div style={{
                            background: 'rgba(25, 25, 30, 0.95)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '12px',
                            padding: '8px',
                            minWidth: '160px',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                        }}>
                            {languages.map((l) => (
                                <div
                                    key={l.code}
                                    onClick={() => {
                                        setLang(l.code);
                                        setIsHovered(false);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '10px 12px',
                                        cursor: 'pointer',
                                        borderRadius: '8px',
                                        transition: '0.2s',
                                        background: lang === l.code ? 'rgba(255,255,255,0.08)' : 'transparent',
                                        color: '#ffffff',
                                        fontSize: '13px',
                                        fontWeight: 600
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.background = lang === l.code ? 'rgba(255,255,255,0.08)' : 'transparent')}
                                >
                                    <span style={{ display: 'flex', borderRadius: '2px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                                        {l.flag}
                                    </span>
                                    <span>{l.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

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
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    textDecoration: 'none',
                    zIndex: 101,
                    flexShrink: 0 // Логотип никогда не сжимается
                }}>
                    <img src="/logo.svg" alt="Skyrix Logo" style={{ width: '160px', display: 'block' }} />
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: 'flex', gap: '32px' }}>
                    <Link href="#platform" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>Platform</Link>
                    <Link href="#modules" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>Modules</Link>
                    <Link href="#ai" style={{ color: 'var(--silver)', textDecoration: 'none', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', transition: 'all 0.3s' }}>AI Cortex</Link>
                </nav>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Link href="#" className="btn btn-primary" style={{ padding: '8px 24px', fontSize: '12px', boxShadow: 'none' }}>Log In</Link>
                        <LangSwitcher />
                    </div>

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
                    <LangSwitcher isMobile />
                </div>
            </div>
        </header>
    );
};

export default Header;
