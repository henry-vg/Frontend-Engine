import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    background: { default: "#f7f6f0", paper: "#eeeee5" },
    primary: { main: "#2d493e", dark: "#203a30", contrastText: "#ffffff" },
    text: { primary: "#1e2d27", secondary: "#515f55" },
    divider: "#d5d9cc",
  },
  typography: {
    fontFamily:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 4,
          minHeight: 48,
          padding: "0.65rem 1.05rem",
          fontWeight: 650,
          lineHeight: 1.45,
          textTransform: "none",
        },
      },
    },
  },
});
