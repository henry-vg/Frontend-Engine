import { createTheme } from "@mui/material/styles";

const mono = '"Courier New", ui-monospace, monospace';

export const surveyTheme = createTheme({
  cssVariables: true,
  spacing: 6,
  shape: { borderRadius: 0 },
  palette: {
    background: { default: "#eaf0f5", paper: "#f7faff" },
    primary: { main: "#153eb9", dark: "#122e82", contrastText: "#ffffff" },
    text: { primary: "#121d32", secondary: "#3c4c64" },
    divider: "#9cacc2",
  },
  typography: {
    fontFamily: "Arial, Helvetica, sans-serif",
    button: { fontFamily: mono, fontWeight: 700, letterSpacing: "0.04em" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 44, paddingInline: 16 } },
    },
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        "body .site-shell": {
          borderInline: `1px solid ${theme.palette.divider}`,
          paddingInline: theme.spacing(4),
        },
        "body .site-header": { paddingBlock: theme.spacing(1), minHeight: 60 },
        "body .site-header a, body .site-footer, body .language-select, body figcaption":
          { fontFamily: mono },
        "body .wordmark": {
          fontSize: "1rem",
          letterSpacing: 0,
          textTransform: "uppercase",
        },
        "body .wordmark-mark": {
          borderRadius: 0,
          transform: "none",
          backgroundColor: theme.palette.primary.main,
        },
        "body .language-select": { borderRadius: 0 },
        "body .hero": {
          gridTemplateColumns: "minmax(0, 4fr) minmax(0, 5fr)",
          alignItems: "start",
          paddingBlock: theme.spacing(6),
          gap: theme.spacing(5),
        },
        "body .hero-copy": {
          borderTop: `4px solid ${theme.palette.primary.main}`,
          paddingTop: theme.spacing(3),
          paddingBottom: 0,
        },
        "body .eyebrow": {
          fontFamily: mono,
          fontSize: "0.8rem",
          letterSpacing: "0.09em",
        },
        "body .eyebrow span": { width: 6, height: 6 },
        "body .hero h1": {
          fontFamily: theme.typography.fontFamily,
          fontWeight: 800,
          fontSize: "clamp(2.65rem, 5.15vw, 5.1rem)",
          letterSpacing: "-0.055em",
        },
        "body .hero h1 em": { fontStyle: "normal" },
        "body .intro": { fontSize: "1rem", marginBlock: theme.spacing(3) },
        "body .hero-figure img": {
          aspectRatio: "3 / 2",
          filter: "grayscale(100%) contrast(1.05)",
        },
        "body figcaption": {
          margin: 0,
          padding: theme.spacing(2),
          background: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
        },
        "body .field-note": {
          gap: theme.spacing(3),
          padding: theme.spacing(4),
          background: "#162640",
          color: "#f7faff",
          marginBottom: theme.spacing(5),
        },
        "body .field-note h2, body .field-records h2": {
          fontFamily: theme.typography.fontFamily,
          fontWeight: 750,
          fontSize: "clamp(1.55rem, 3vw, 2.35rem)",
          letterSpacing: "-0.035em",
        },
        "body .field-note p": { color: "#e3eefa" },
        "body .field-records": { marginBottom: theme.spacing(5) },
        "body .records-heading": {
          gap: theme.spacing(1),
          marginBottom: theme.spacing(2),
        },
        "body .records-status, body .record-row": {
          fontFamily: mono,
          fontSize: "0.875rem",
        },
        "body .record-link": { padding: theme.spacing(2, 3) },
        "body .record-page": {
          "--record-heading-font": theme.typography.fontFamily,
          "--record-heading-weight": 800,
          "--record-heading-size": "clamp(2.5rem, 6.3vw, 5.4rem)",
          "--record-image-filter": "grayscale(100%) contrast(1.05)",
        },
        "body .record-facts, body .record-back": { fontFamily: mono },
        "body .record-id": { color: theme.palette.primary.main },
        [theme.breakpoints.down("md")]: {
          "body .site-shell": { paddingInline: 0, border: 0 },
          "body .hero, body .field-note": { gridTemplateColumns: "1fr" },
          "body .hero": {
            gap: theme.spacing(3),
            paddingBlock: theme.spacing(4),
          },
        },
      }),
    },
  },
});
