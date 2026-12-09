
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window === 'undefined') {
            return 'system';
        }

        const savedTheme = localStorage.getItem('theme');

        if (
            savedTheme === 'light' ||
            savedTheme === 'dark' ||
            savedTheme === 'system'
        ) {
            return savedTheme;
        }

        return 'system';
    });

    const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        const media = window.matchMedia('(prefers-color-scheme: dark)');

        const updateSystemTheme = () => {
            setSystemTheme(media.matches ? 'dark' : 'light');
        };

        updateSystemTheme();
        media.addEventListener('change', updateSystemTheme);

        return () => {
            media.removeEventListener('change', updateSystemTheme);
        };
    }, []);

    const resolvedTheme = theme === 'system' ? systemTheme : theme;

    useEffect(() => {
        document.documentElement.classList.toggle(
            'dark',
            resolvedTheme === 'dark',
        );

        localStorage.setItem('theme', theme);
    }, [theme, resolvedTheme]);

    return (
        <ThemeContext.Provider
            value={{ theme, setTheme, resolvedTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }

    return context;
}
