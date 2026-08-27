import React, {
    createContext,
    useContext,
    useMemo,
    useState,
  } from 'react';
  
  import {
    COLORS,
    DARK_COLORS,
  } from '@constants/theme';
  
  type ThemeMode = 'light' | 'dark';
  
  type ThemeColors =
    | typeof COLORS
    | typeof DARK_COLORS;
  
  type ThemeContextValue = {
    mode: ThemeMode;
    colors: ThemeColors;
    toggleTheme: () => void;
  };
  
  const ThemeContext =
    createContext<ThemeContextValue | undefined>(
      undefined,
    );
  
  export function ThemeProvider({
    children,
  }: {
    children: React.ReactNode;
  }) {
    const [mode, setMode] =
      useState<ThemeMode>('light');
  
    const toggleTheme = () => {
      setMode(prev =>
        prev === 'light' ? 'dark' : 'light',
      );
    };
  
    const colors =
      mode === 'light'
        ? COLORS
        : DARK_COLORS;
  
    const value: ThemeContextValue = useMemo(
      () => ({
        mode,
        colors,
        toggleTheme,
      }),
      [mode],
    );
  
    return (
      <ThemeContext.Provider value={value}>
        {children}
      </ThemeContext.Provider>
    );
  }
  
  export function useTheme() {
    const context = useContext(ThemeContext);
  
    if (!context) {
      throw new Error(
        'useTheme must be used inside ThemeProvider',
      );
    }
  
    return context;
  }