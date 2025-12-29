"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface SelectedItem {
    id: string;
    name: string;
    price?: string;
}

interface SelectionContextType {
    selectedItems: SelectedItem[];
    toggleItem: (item: SelectedItem) => void;
    clearCart: () => void;
    isItemSelected: (id: string) => boolean;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export const SelectionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);

    const toggleItem = (item: SelectedItem) => {
        setSelectedItems(prev => {
            const index = prev.findIndex(i => i.id === item.id);
            if (index === -1) {
                return [...prev, item];
            } else {
                return prev.filter(i => i.id !== item.id);
            }
        });
    };

    const clearCart = () => setSelectedItems([]);

    const isItemSelected = (id: string) => selectedItems.some(i => i.id === id);

    return (
        <SelectionContext.Provider value={{ selectedItems, toggleItem, clearCart, isItemSelected }}>
            {children}
        </SelectionContext.Provider>
    );
};

export const useSelection = () => {
    const context = useContext(SelectionContext);
    if (!context) {
        throw new Error('useSelection must be used within a SelectionProvider');
    }
    return context;
};
