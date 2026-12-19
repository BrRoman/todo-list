import { createContext, useContext, useState, type ReactNode } from "react";

export type THEME = "light" | "dark";

interface ThemeContextType {
  theme: THEME;
  setTheme: React.Dispatch<React.SetStateAction<THEME>>;
}

// Cookie "oscuro/claro)":
export const COOKIE_NAME = "theme";

// Función para recuperar la cookie "theme":
function getCookie(name: string) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

// Context "theme":
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Estado para almacenar el modo oscuor/claro:
  const [theme, setTheme] = useState<THEME>(() => {
    // If cookie "theme", devuélvela:
    const saved = getCookie(COOKIE_NAME);
    if (saved === "dark" || saved === "light") return saved;

    // Si no, return "light" si la preferencia del usuario no es "dark":
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
