import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { Settings } from '../types';

interface ThemeContextType {
  settings: Settings | null;
  refreshSettings: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType>({
  settings: null,
  refreshSettings: async () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null);

  const refreshSettings = async () => {
    try {
      const data = await api.settings.get();
      setSettings(data);
      applyTheme(data);
    } catch (error) {
      console.error('Failed to load theme settings:', error);
    }
  };

  const applyTheme = (data: Settings) => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', data.primary_color);
    root.style.setProperty('--accent-color', data.accent_color);
    root.style.setProperty('--heading-font', data.heading_font);
    root.style.setProperty('--body-font', data.body_font);
    
    // Update document title
    if (data.site_name) {
      document.title = data.site_name;
    }
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  return (
    <ThemeContext.Provider value={{ settings, refreshSettings }}>
      {children}
    </ThemeContext.Provider>
  );
}
