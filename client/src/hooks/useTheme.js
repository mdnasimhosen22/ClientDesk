import { useCallback, useState } from 'react';

export default function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'light');

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('cms_theme', next);
    } catch (e) {}
    setTheme(next);
  }, [theme]);

  return { theme, toggle };
}
