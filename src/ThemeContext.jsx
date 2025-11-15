import { createContext, useContext, useEffect } from "react";

const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  // Always enable dark mode once on mount
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const value = {
    theme: "dark",
    toggleTheme: () => {}, // does nothing now
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
