import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
    bankerName: string | null;
    login: (name: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [bankerName, setBankerName] = useState<string | null>(null);

    const login = (name: string) => {
        setBankerName(name);
    };

    const logout = () => {
        setBankerName(null);
    };

    return (
        <AuthContext.Provider value={{ bankerName, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};