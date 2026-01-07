"use client";

import React from 'react';
import { useSelection } from '@/context/SelectionContext';

const RequestBar: React.FC = () => {
    const { selectedItems } = useSelection();

    const isVisible = selectedItems.length > 0;

    const summary = selectedItems.map(i => i.name).join(', ');
    const displaySummary = summary.length > 50 ? summary.substring(0, 50) + '...' : summary;

    return (
        <div className={`request-bar ${isVisible ? 'visible' : ''}`}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div className="cart-icon-wrap" style={{
                        position: 'relative',
                        background: 'rgba(255, 140, 0, 0.1)',
                        width: '44px',
                        height: '44px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        border: '1px solid rgba(255, 140, 0, 0.2)',
                        flexShrink: 0
                    }}>
                        <span style={{ transform: 'translateY(-1px)' }}>🛒</span>
                        <span className="cart-count" style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: 'var(--primary)',
                            color: '#000',
                            fontSize: '11px',
                            fontWeight: 900,
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px solid #0A0A0F'
                        }}>
                            {selectedItems.length}
                        </span>
                    </div>
                    <div className="request-info">
                        <div style={{ fontWeight: 700, color: '#fff', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>Your Selection</div>
                        <div className="request-summary" style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                            {isVisible ? displaySummary : 'No items selected'}
                        </div>
                    </div>
                </div>

                <button className="btn btn-primary req-btn" style={{ padding: '12px 32px', fontSize: '13px', flexShrink: 0 }}>
                    Initialize Configuration
                </button>
            </div>
        </div>
    );
};

export default RequestBar;
