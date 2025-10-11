import { createTheme } from "@mui/material/styles";

// Common font variables
const fontFamily = "'Inter', sans-serif";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#3B82F6" },
    secondary: { main: "#FBBF24" },
    background: {
      default: "#F9FAFB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#111827",
      secondary: "#4B5563",
    },
    error: { main: "#EF4444" },
    success: { main: "#10B981" },
  },
  typography: {
    fontFamily,
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },
    body1: { fontWeight: 400 },
    body2: { fontWeight: 400 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.05)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: "none",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-2px)",
          },
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#60A5FA" },
    secondary: { main: "#FACC15" },
    background: {
      default: "#1F2937",
      paper: "#111827",
    },
    text: {
      primary: "#F9FAFB",
      secondary: "#D1D5DB",
    },
    error: { main: "#F87171" },
    success: { main: "#34D399" },
  },
  typography: lightTheme.typography, // reuse font settings
  components: lightTheme.components, // reuse glass effect components
});
