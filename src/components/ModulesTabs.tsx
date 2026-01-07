"use client";

import React, { useState } from 'react';
import { useSelection } from '@/context/SelectionContext';

const ModulesTabs: React.FC = () => {
    const [activeTab, setActiveTab] = useState('menu');
    const { toggleItem, isItemSelected } = useSelection();

    const tabs = [
        {
            id: 'menu', label: 'Menu', icon: (
                <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            )
        },
        {
            id: 'delivery', label: 'Delivery', icon: (
                <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="5" cy="18" r="2"></circle>
                    <circle cx="19" cy="6" r="2"></circle>
                    <path d="M7 18h4a4 4 0 0 0 4-4V8a4 4 0 0 1 4-4h2"></path>
                    <path d="M15 6l4-4 4 4"></path>
                </svg>
            )
        },
        {
            id: 'store', label: 'Warehouse', icon: (
                <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18v-8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8z"></path>
                    <polyline points="16 11 16 3 8 3 8 11"></polyline>
                </svg>
            )
        },
        {
            id: 'catalog', label: 'Catalog', icon: (
                <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
            )
        },
        {
            id: 'ai', label: 'AI Cortex', icon: (
                <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="6" height="6"></rect>
                    <path d="M9 9l-3-3"></path>
                    <path d="M15 9l3-3"></path>
                    <path d="M9 15l-3 3"></path>
                    <path d="M15 15l3 3"></path>
                    <circle cx="4" cy="4" r="2"></circle>
                    <circle cx="20" cy="4" r="2"></circle>
                    <circle cx="4" cy="20" r="2"></circle>
                    <circle cx="20" cy="20" r="2"></circle>
                </svg>
            )
        }
    ];

    return (
        <section id="modules" className="container section-container" style={{ margin: '140px auto' }}>
            <div className="section-header" style={{ textAlign: 'center', marginBottom: '80px' }}>
                <div className="mono" style={{ color: 'var(--primary)' }}>Modules</div>
                <h2 className="section-title" style={{ fontSize: '56px', marginBottom: '16px', textTransform: 'uppercase' }}>Plug-and-Play <span className="text-gradient">Intelligence</span></h2>
                <p className="section-desc" style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '18px' }}>
                    Select a module to view capabilities and pricing.
                </p>
            </div>

            <div className="tabs-nav" style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '16px',
                marginBottom: '60px',
                flexWrap: 'wrap'
            }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            background: activeTab === tab.id ? 'var(--primary)' : 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid var(--border-glass)',
                            padding: '16px 32px',
                            borderRadius: '12px',
                            color: activeTab === tab.id ? '#000' : 'var(--text-muted)',
                            fontSize: '16px',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontWeight: 700,
                            fontFamily: 'var(--font-outfit)',
                            boxShadow: activeTab === tab.id ? '0 0 30px rgba(255, 140, 0, 0.3)' : 'none'
                        }}
                    >
                        <span style={{ width: '20px', height: '20px', display: 'flex' }}>{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="tab-content">
                {activeTab === 'menu' && (
                    <div className="tab-inner" style={{ animation: 'fadeIn 0.5s ease' }}>
                        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                            <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>Skyrix Menu Node</h3>
                            <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                                The ultimate digital menu solution. QR access, multi-language support, and instant updates.
                                No more PDF pinch-zooming.
                            </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                            {/* Start */}
                            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                                <div style={{ textAlign: 'center', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid var(--border-glass)' }}>
                                    <h4 style={{ textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px' }}>Menu Start</h4>
                                    <div style={{ fontSize: '36px', fontWeight: 700, margin: '16px 0 8px' }}>3 000 ֏ <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>/mo</span></div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Perfect for small cafes.</p>
                                </div>
                                <ul style={{ listStyle: 'none', marginBottom: '32px', flex: 1, padding: 0 }}>
                                    {['Up to 50 items', '1 language', 'Subdomain access', 'Color scheme selection'].map((f, i) => (
                                        <li key={i} style={{ marginBottom: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ color: 'var(--primary)' }}>✓</span> {f}
                                        </li>
                                    ))}
                                    <li style={{ color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ color: 'var(--primary)' }}>✓</span> 1 month free
                                    </li>
                                </ul>
                                <button
                                    className={`btn ${isItemSelected('menu-start') ? 'btn-primary' : 'btn-glass'}`}
                                    style={{ width: '100%' }}
                                    onClick={() => toggleItem({ id: 'menu-start', name: 'Menu Start', price: '3 000 ֏' })}
                                >
                                    {isItemSelected('menu-start') ? 'Selected ✓' : 'Select Plan'}
                                </button>
                            </div>

                            {/* Pro */}
                            <div className="glass-card popular-card" style={{ display: 'flex', flexDirection: 'column', borderColor: 'var(--primary)', position: 'relative', zIndex: 2 }}>
                                <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', background: 'var(--primary)', padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 800, color: '#000' }}>POPULAR</div>
                                <div style={{ textAlign: 'center', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid var(--border-glass)' }}>
                                    <h4 style={{ textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px' }}>Menu Pro</h4>
                                    <div style={{ fontSize: '36px', fontWeight: 700, margin: '16px 0 8px' }}>5 000 ֏ <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>/mo</span></div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>For growing restaurants.</p>
                                </div>
                                <ul style={{ listStyle: 'none', marginBottom: '32px', flex: 1, padding: 0 }}>
                                    {['Up to 500 items', '3 languages', 'Own domain connection', 'Combo meals'].map((f, i) => (
                                        <li key={i} style={{ marginBottom: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ color: 'var(--primary)' }}>✓</span> {f}
                                        </li>
                                    ))}
                                    <li style={{ color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ color: 'var(--primary)' }}>✓</span> 1 month free
                                    </li>
                                </ul>
                                <button
                                    className={`btn ${isItemSelected('menu-pro') ? 'btn-glass' : 'btn-primary'}`}
                                    style={{ width: '100%', background: isItemSelected('menu-pro') ? 'rgba(255,255,255,0.1)' : 'var(--primary)', color: isItemSelected('menu-pro') ? '#fff' : '#000' }}
                                    onClick={() => toggleItem({ id: 'menu-pro', name: 'Menu Pro', price: '5 000 ֏' })}
                                >
                                    {isItemSelected('menu-pro') ? 'Selected ✓' : 'Select Pro Plan'}
                                </button>
                            </div>

                            {/* Business */}
                            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                                <div style={{ textAlign: 'center', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid var(--border-glass)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                                        <h4 style={{ textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px' }}>Business</h4>
                                        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '10px' }}>COMING SOON</span>
                                    </div>
                                    <div style={{ fontSize: '36px', fontWeight: 700, margin: '16px 0 8px' }}>11 000 ֏ <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>/mo</span></div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Full scale operations.</p>
                                </div>
                                <ul style={{ listStyle: 'none', marginBottom: '32px', flex: 1, padding: 0 }}>
                                    {['Unlimited items & languages', 'Custom theme', 'Table ordering', 'Promotions & Notifications'].map((f, i) => (
                                        <li key={i} style={{ marginBottom: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ color: 'var(--primary)' }}>✓</span> {f}
                                        </li>
                                    ))}
                                    <li style={{ color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ color: 'var(--primary)' }}>✓</span> 1 month free
                                    </li>
                                </ul>
                                <button
                                    className={`btn ${isItemSelected('menu-business') ? 'btn-primary' : 'btn-glass'}`}
                                    style={{ width: '100%' }}
                                    onClick={() => toggleItem({ id: 'menu-business', name: 'Menu Business', price: '11 000 ֏' })}
                                >
                                    {isItemSelected('menu-business') ? 'Selected ✓' : 'Pre-order'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'delivery' && (
                    <div className="tab-inner" style={{ textAlign: 'center', padding: '80px', animation: 'fadeIn 0.5s ease' }}>
                        <div className="glass-card">
                            <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>Delivery Node</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Advanced logistics orchestration coming soon.</p>
                        </div>
                    </div>
                )}

                {activeTab === 'store' && (
                    <div className="tab-inner" style={{ textAlign: 'center', padding: '80px', animation: 'fadeIn 0.5s ease' }}>
                        <div className="glass-card">
                            <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>Warehouse Node</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Kitchen and assemblage management interface.</p>
                        </div>
                    </div>
                )}

                {activeTab === 'catalog' && (
                    <div className="tab-inner" style={{ animation: 'fadeIn 0.5s ease' }}>
                        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                            <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>Skyrix Catalog Node</h3>
                            <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                                More than a website. A complete digital infrastructure with a built-in mobile app.
                                <br /><span style={{ color: 'var(--primary)' }}>Choose your maturity level.</span>
                            </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                            {[
                                { title: 'Base', price: 'Entry', desc: 'For small shops & cafes.', features: ['📱 Flutter Android App', 'Web Catalog', 'Multi-language', 'Search & Filters', 'Weekly Updates'], btn: 'Start Base' },
                                { title: 'Plus', price: 'Business', desc: 'Understand your demand.', features: ['All Base features', '📈 View Analytics', 'Popular Items', 'History & exports', 'Notifications'], btn: 'Upgrade to Plus' },
                                { title: 'Smart', price: 'Global AI', desc: 'Collective intelligence.', features: ['All Plus features', '🧠 Smart Recs', 'Market Trends', 'Demand Forecast', 'Pre-trained Model'], btn: 'Enable Smart', primary: true },
                                { title: 'AI Pro', price: 'Custom', desc: 'Your personal brain.', features: ['Dedicated Model', 'Personal Forecasts', 'Warehouse Sync', 'Scenario Support', 'Deep Learning'], btn: 'Contact Sales' }
                            ].map((plan, i) => (
                                <div key={i} className="glass-card" style={{ display: 'flex', flexDirection: 'column', borderColor: plan.primary ? 'var(--secondary)' : 'var(--border-glass)' }}>
                                    <div style={{ textAlign: 'center', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid var(--border-glass)' }}>
                                        <h4 style={{ textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px' }}>{plan.title}</h4>
                                        <div style={{ fontSize: '28px', fontWeight: 700, margin: '16px 0 8px' }}>{plan.price}</div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{plan.desc}</p>
                                    </div>
                                    <ul style={{ listStyle: 'none', marginBottom: '32px', flex: 1, padding: 0 }}>
                                        {plan.features.map((f, j) => (
                                            <li key={j} style={{ marginBottom: '12px', color: 'var(--text-muted)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ color: 'var(--primary)' }}>✓</span> {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <button
                                        className={`btn ${isItemSelected(`catalog-${plan.title.toLowerCase()}`) ? (plan.primary ? 'btn-glass' : 'btn-primary') : (plan.primary ? 'btn-primary' : 'btn-glass')}`}
                                        style={{ width: '100%', fontSize: '12px' }}
                                        onClick={() => toggleItem({ id: `catalog-${plan.title.toLowerCase()}`, name: `Catalog ${plan.title}`, price: plan.price })}
                                    >
                                        {isItemSelected(`catalog-${plan.title.toLowerCase()}`) ? 'Selected ✓' : plan.btn}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'ai' && (
                    <div className="tab-inner" style={{ textAlign: 'center', padding: '80px', animation: 'fadeIn 0.5s ease' }}>
                        <div className="glass-card">
                            <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>Cortex (AI)</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Predictive analytics engine.</p>
                        </div>
                    </div>
                )}
            </div>

        </section>
    );
};

export default ModulesTabs;
