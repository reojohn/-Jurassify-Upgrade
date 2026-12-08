import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
type Theme = 'light' | 'dark';
const ThemeContext = createContext<{theme: Theme; toggleTheme: () => void; setTheme: (theme: Theme) => void} | null>(null);
export function ThemeProvider({children}: {children: ReactNode}) {
    const [theme,setTheme] = useState<Theme>(() => { try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; } });
    useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='dark'?'#090d0b':'#f3efe5'); try { localStorage.setItem('theme',theme); } catch { /* optional preference */ } },[theme]);
    return <ThemeContext.Provider value={{theme,setTheme,toggleTheme:()=>setTheme(t=>t==='dark'?'light':'dark')}}>{children}</ThemeContext.Provider>;
}
export function useTheme() { const value=useContext(ThemeContext); if(!value) throw new Error('ThemeProvider is missing.'); return value; }
