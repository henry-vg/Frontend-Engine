import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import coast from "../../assets/coast.webp";
import { setPageMetadata } from "../../i18n";
import type { FieldRecord } from "./fieldRecordsApi";
import { recordDate, recordDistance } from "./recordFormatting";
import RecordsError from "./RecordsError";
import { useFieldRecords } from "./useFieldRecords";
import "./field-record-page.css";

const notes = ["place", "walk", "observations"] as const;

export default function FieldRecordPage() {
  const { t, i18n } = useTranslation();
  const { recordId } = useParams();
  const { state, retry } = useFieldRecords(Boolean(recordId));
  const record =
    recordId && state.status === "ready"
      ? state.records.find((entry) => entry.id === recordId)
      : undefined;
  const missing = !recordId || (state.status === "ready" && !record);
  const entryKey = record && ["recordDetail.entries", record.id].join(".");
  const hasNotes = entryKey && i18n.exists(`${entryKey}.name`);
  const title = record
    ? hasNotes
      ? t(`${entryKey}.name`)
      : t("recordDetail.untitled", {
          kind: t(`records.kind.${record.kind}`),
          id: record.id,
        })
    : missing
      ? t("recordDetail.notFound")
      : t("records.title");
  const summary = record && hasNotes ? t(`${entryKey}.summary`) : undefined;
  const siteTitle = t("siteTitle");
  const siteDescription = t("pageDescription");
  const pageTitle = t("recordDetail.title", {
    record: title,
    journal: siteTitle,
  });
  const description =
    summary ??
    (missing ? t("recordDetail.notFoundDescription") : siteDescription);

  useEffect(() => {
    setPageMetadata(pageTitle, description);
    return () => setPageMetadata(siteTitle, siteDescription);
  }, [description, pageTitle, siteDescription, siteTitle]);

  return (
    <main className="record-page" tabIndex={-1} aria-labelledby="record-title">
      {record ? (
        <RecordEntry
          record={record}
          title={title}
          entryKey={hasNotes ? entryKey : undefined}
          summary={summary}
        />
      ) : (
        <div className="record-page-status">
          <h1 id="record-title">{title}</h1>
          {missing ? (
            <>
              <p>{t("recordDetail.notFoundDescription")}</p>
              <Link className="record-back" to="/#records">
                <span aria-hidden="true">←</span> {t("recordDetail.back")}
              </Link>
            </>
          ) : state.status === "error" ? (
            <RecordsError retry={retry} />
          ) : (
            <p role="status">{t("records.loading")}</p>
          )}
        </div>
      )}
    </main>
  );
}

function RecordEntry({
  record,
  title,
  entryKey,
  summary,
}: {
  record: FieldRecord;
  title: string;
  entryKey?: string;
  summary?: string;
}) {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage;

  return (
    <article aria-labelledby="record-title">
      <header className="record-masthead">
        <div>
          <p className="eyebrow">
            <span aria-hidden="true" /> {t(`records.kind.${record.kind}`)}
          </p>
          <h1 id="record-title">{title}</h1>
          {summary && <p className="record-deck">{summary}</p>}
        </div>
        <dl className="record-facts">
          <div>
            <dt>{t("recordDetail.date")}</dt>
            <dd>
              <time dateTime={record.observedOn}>
                {recordDate(locale, "long").format(new Date(record.observedOn))}
              </time>
            </dd>
          </div>
          <div>
            <dt>{t("recordDetail.distance")}</dt>
            <dd>{recordDistance(locale).format(record.distanceKm)}</dd>
          </div>
          {entryKey && (
            <div>
              <dt>{t("recordDetail.terrain")}</dt>
              <dd>{t(`${entryKey}.terrain`)}</dd>
            </div>
          )}
        </dl>
      </header>

      <figure className="record-panorama">
        <img
          src={coast}
          alt={t("hero.imageAlt")}
          width="1536"
          height="1024"
          fetchPriority="high"
        />
        <figcaption>
          <span>{t("recordDetail.photoCaption")}</span>
          <span className="record-id">{record.id}</span>
        </figcaption>
      </figure>

      <div className="record-notes">
        {entryKey ? (
          notes.map((note) => (
            <section className={`record-note record-note-${note}`} key={note}>
              <h2>{t(`recordDetail.${note}`)}</h2>
              <p>{t(`${entryKey}.${note}`)}</p>
            </section>
          ))
        ) : (
          <section className="record-note">
            <h2>{t("recordDetail.relatedNotes")}</h2>
            <p>{t(`recordDetail.kindNotes.${record.kind}`)}</p>
          </section>
        )}
      </div>
      <div className="record-end">
        <Link className="record-back" to="/#records">
          <span aria-hidden="true">←</span> {t("recordDetail.back")}
        </Link>
      </div>
    </article>
  );
}
