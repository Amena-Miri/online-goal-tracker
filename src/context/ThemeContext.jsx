import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within ThemeContextProvider');
  }
  return context;
};

export const ThemeContextProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('themeMode') || 'light';
  });

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  const [dir, setDir] = useState(() => {
    return localStorage.getItem('dir') || 'ltr';
  });

  const [customTheme, setCustomTheme] = useState(() => {
    const saved = localStorage.getItem('customTheme');
    return saved
      ? JSON.parse(saved)
      : {
          primary: '#6366f1',
          secondary: '#f43f5e',
        };
  });

  // Change theme
  const toggleTheme = () => {
    const newTheme = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newTheme);
    localStorage.setItem('themeMode', newTheme);
  };

// change Language 
  const changeLanguage = (lang) => {
    setLanguage(lang);
    const newDir = lang === 'fa' ? 'rtl' : 'ltr';
    setDir(newDir);

    localStorage.setItem('language', lang);
    localStorage.setItem('dir', newDir);
    document.documentElement.dir = newDir;
  };

  const updateCustomTheme = (value) => {
    let newTheme;

    if (typeof value === 'string') {
      newTheme = {
        ...customTheme,
        primary: value,
      };
    } else {
      newTheme = {
        ...customTheme,
        ...value,
      };
    }

    console.log('Updated Theme:', newTheme);

    setCustomTheme(newTheme);
    localStorage.setItem('customTheme', JSON.stringify(newTheme));
  };

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        language,
        dir,
        customTheme,
        toggleTheme,
        changeLanguage,
        updateCustomTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};