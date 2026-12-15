import { useEffect, useState } from "react";
import { fetchFieldRecords, type FieldRecord } from "./fieldRecordsApi";

type RecordsState =
  { status: "loading" | "error" } | { status: "ready"; records: FieldRecord[] };

export function useFieldRecords(enabled = true) {
  const [state, setState] = useState<RecordsState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;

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
  }, [attempt, enabled]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((previous) => previous + 1);
  }

  return { state, retry };
}
