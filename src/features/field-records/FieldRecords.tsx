import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { fetchFieldRecords, type FieldRecord } from "./fieldRecordsApi";

type RecordsState =
  { status: "loading" | "error" } | { status: "ready"; records: FieldRecord[] };

export default function FieldRecords() {
  const { t, i18n } = useTranslation();
  const [state, setState] = useState<RecordsState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    void fetchFieldRecords(controller.signal).then(
      (records) => {
        if (!controller.signal.aborted) setState({ status: "ready", records });
      },
      () => {
        if (!controller.signal.aborted) setState({ status: "error" });
      },
    );

    return () => controller.abort();
  }, [attempt]);

  const locale = i18n.resolvedLanguage;
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const distance = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "kilometer",
  });
  const count = state.status === "ready" ? state.records.length : 0;

  return (
    <section
      className="field-records"
      id="records"
      aria-labelledby="records-title"
      tabIndex={-1}
    >
      <div className="records-heading">
        <h2 id="records-title">{t("records.title")}</h2>
        <p className="records-status" role="status">
          {state.status === "loading" && t("records.loading")}
          {state.status === "ready" &&
            (count === 0 ? t("records.empty") : t("records.count", { count }))}
        </p>
      </div>

      {state.status === "error" && (
        <Paper variant="outlined" className="records-feedback">
          <p role="alert">{t("records.error")}</p>
          <Button
            variant="outlined"
            onClick={() => {
              setState({ status: "loading" });
              setAttempt((previous) => previous + 1);
            }}
          >
            {t("records.retry")}
          </Button>
        </Paper>
      )}

      {state.status === "ready" && count > 0 && (
        <Paper
          component="ul"
          variant="outlined"
          className="records-list"
          role="list"
        >
          {state.records.map((record) => (
            <li className="record-row" key={record.id}>
              <span className="record-id">{record.id}</span>
              <span className="record-kind">
                {t(`records.kind.${record.kind}`)}
              </span>
              <time dateTime={record.observedOn}>
                {date.format(new Date(record.observedOn))}
              </time>
              <span className="record-distance">
                {distance.format(record.distanceKm)}
              </span>
            </li>
          ))}
        </Paper>
      )}
    </section>
  );
}
