import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { i18n, i18nReady } from "./i18n";
import { surveyTheme } from "./surveyTheme";
import { theme } from "./theme";
import "./styles.css";

async function renderApp() {
  await i18nReady;

  const root = createRoot(document.getElementById("root")!);
  const activeTheme =
    import.meta.env.VITE_VISUAL_IDENTITY === "survey" ? surveyTheme : theme;

  try {
    if (import.meta.env.DEV && import.meta.env.VITE_API_MODE === "mock") {
      const [{ setupWorker }, { handlers }] = await Promise.all([
        import("msw/browser"),
        import("./mocks/handlers"),
      ]);
      await setupWorker(...handlers).start({ onUnhandledFrame: "bypass" });
    }
  } catch (error) {
    console.error(error);
    root.render(<p role="alert">{i18n.t("startup.mockError")}</p>);
    return;
  }

  root.render(
    <StrictMode>
      <ThemeProvider theme={activeTheme}>
        <CssBaseline />
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </StrictMode>,
  );
}

void renderApp();
