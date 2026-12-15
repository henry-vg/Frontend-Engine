import Button from "@mui/material/Button";
import { Trans, useTranslation } from "react-i18next";
import coast from "./assets/coast.webp";
import FieldRecords from "./features/field-records/FieldRecords";
import { supportedLanguages } from "./i18n";

export default function App() {
  const { t, i18n } = useTranslation();

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark" aria-hidden="true" />
          {t("siteTitle")}
        </a>
        <div className="header-actions">
          <a className="header-link note-link" href="#note">
            {t("navigation.note")} <span aria-hidden="true">↓</span>
          </a>
          <a className="header-link records-link" href="#records">
            {t("records.title")} <span aria-hidden="true">↓</span>
          </a>
          <select
            className="language-select"
            aria-label={t("language.label")}
            value={i18n.resolvedLanguage}
            onChange={(event) =>
              void i18n.changeLanguage(event.currentTarget.value)
            }
          >
            {supportedLanguages.map((language) => (
              <option key={language} lang={language} value={language}>
                {t("language.name", { lng: language })}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true" /> {t("hero.region")}
            </p>
            <h1 id="hero-title">
              <Trans
                t={t}
                i18nKey="hero.title"
                components={{ lineBreak: <br />, emphasis: <em /> }}
              />
            </h1>
            <p className="intro">{t("hero.intro")}</p>
            <Button
              variant="contained"
              href="#note"
              endIcon={<span aria-hidden="true">↓</span>}
            >
              {t("hero.readNote")}
            </Button>
          </div>

          <figure className="hero-figure">
            <img
              src={coast}
              alt={t("hero.imageAlt")}
              width="1536"
              height="1024"
              fetchPriority="high"
            />
            <figcaption>{t("hero.caption")}</figcaption>
          </figure>
        </section>

        <article
          className="field-note"
          id="note"
          aria-labelledby="note-title"
          tabIndex={-1}
        >
          <h2 id="note-title">{t("note.title")}</h2>
          <p>{t("note.body")}</p>
        </article>
        <FieldRecords />
      </main>

      <footer className="site-footer">
        <span>Frontend-Engine</span>
        <a href="#top">
          {t("navigation.backToTop")} <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  );
}
