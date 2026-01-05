import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    // ✅ Load saved mode safely from localStorage
    const storedMode = localStorage.getItem("darkMode");
    return storedMode ? storedMode === "true" : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);

    const body = document.body.classList;
    if (darkMode) {
      body.add("bg-dark", "text-light");
      body.remove("bg-light", "text-dark");
    } else {
      body.add("bg-light", "text-dark");
      body.remove("bg-dark", "text-light");
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
