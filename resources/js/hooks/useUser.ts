import { createContext, createElement, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { router, usePage } from '@inertiajs/react';

interface User { id: number; name: string; email: string; username?: string }
export interface UserFavorite { dinoId: string; dinoName: string; note: string; image: string }

function readFavorites(key: string | null): UserFavorite[] {
    if (!key) return [];
    try {
        const data: unknown = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(data) ? data.filter(item => item && typeof item.dinoId === 'string' && typeof item.dinoName === 'string' && typeof item.note === 'string' && typeof item.image === 'string') : [];
    } catch { return []; }
}

function useAccountState(user: User | null) {
    const key = user ? `jurassifyFavorites:user:${user.id}` : null;
    const [favorites, setFavorites] = useState<UserFavorite[]>(() => readFavorites(key));
    useEffect(() => {
        try {
            // Legacy browser credentials are not trusted or migrated into real accounts.
            localStorage.removeItem('jurassifyRegisteredUsers');
            localStorage.removeItem('jurassifyUser');
        } catch { /* Storage may be disabled. */ }
    }, []);
    useEffect(() => {
        if (key) try { localStorage.setItem(key, JSON.stringify(favorites)); } catch { /* Storage may be disabled. */ }
    }, [key, favorites]);
    const isLoggedIn = Boolean(user);
    const toggleFavorite = useCallback((dinoId: string, dinoName: string, image: string) => {
        if (!key) return;
        setFavorites(prev => prev.some(f => f.dinoId === dinoId) ? prev.filter(f => f.dinoId !== dinoId) : [...prev, { dinoId, dinoName, image, note: '' }]);
    }, [key]);
    const addOrUpdateNote = useCallback((favorite: UserFavorite) => {
        if (!key) return;
        setFavorites(prev => prev.some(f => f.dinoId === favorite.dinoId) ? prev.map(f => f.dinoId === favorite.dinoId ? { ...f, note: favorite.note } : f) : [...prev, favorite]);
    }, [key]);
    const updateNote = useCallback((dinoId: string, note: string) => {
        if (key) setFavorites(prev => prev.map(f => f.dinoId === dinoId ? { ...f, note } : f));
    }, [key]);
    const removeFavorite = useCallback((dinoId: string) => {
        if (key) setFavorites(prev => prev.filter(f => f.dinoId !== dinoId));
    }, [key]);
    const logout = useCallback(() => router.post('/logout'), []);
    return { user, isLoggedIn, favorites, toggleFavorite, addOrUpdateNote, updateNote, removeFavorite, logout, isDinoFavorited: (id: string) => favorites.some(f => f.dinoId === id) };
}
const UserContext = createContext<ReturnType<typeof useAccountState> | null>(null);
function AccountProvider({ user, children }: { user: User | null; children: ReactNode }) {
    const state = useAccountState(user);
    return createElement(UserContext.Provider, { value: state }, children);
}
export function UserProvider({ children }: { children: ReactNode }) {
    const { auth } = usePage<{ auth: { user: User | null } }>().props;
    // Remount on identity change so favorites from the previous account never render for the next one.
    return createElement(AccountProvider, { key: auth?.user?.id ?? 'guest', user: auth?.user ?? null, children });
}
export function useUser() {
    const state = useContext(UserContext);
    if (!state) throw new Error('useUser must be inside UserProvider');
    return state;
}
