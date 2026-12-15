import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { MemoryRouter } from "react-router";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, beforeEach, expect, it } from "vitest";
import { i18n, i18nReady } from "../../i18n";
import FieldRecords from "./FieldRecords";
import { fieldRecordsUrl, type FieldRecord } from "./fieldRecordsApi";

const records: FieldRecord[] = [
  {
    id: "ATL-TEST",
    kind: "tidalPool",
    observedOn: "2026-05-12",
    distanceKm: 1.6,
  },
];

const server = setupServer();

beforeAll(async () => {
  await i18nReady;
  server.listen({ onUnhandledFrame: "error" });
});
beforeEach(async () => {
  await i18n.changeLanguage("en");
});
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

it("shows loading and formats the same record in the selected language", async () => {
  let sendResponse!: () => void;
  const pendingResponse = new Promise<void>((resolve) => {
    sendResponse = resolve;
  });
  server.use(
    http.get(fieldRecordsUrl.href, async () => {
      await pendingResponse;
      return HttpResponse.json(records);
    }),
  );

  render(<FieldRecords />, { wrapper: MemoryRouter });
  expect(screen.getByRole("status").textContent).toBe("Loading records…");
  sendResponse();

  expect(await screen.findByText("Tidal pool")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("1 entry");
  expect(screen.getByText("May 12, 2026")).toBeTruthy();
  expect(screen.getByText("1.6 km")).toBeTruthy();

  await act(async () => {
    await i18n.changeLanguage("pt-BR");
  });
  expect(screen.getByText("ATL-TEST")).toBeTruthy();
  expect(screen.getByText("Piscina de maré")).toBeTruthy();
  expect(screen.getByText("12 de mai. de 2026")).toBeTruthy();
  expect(screen.getByText("1,6 km")).toBeTruthy();
});

it("explains an empty response", async () => {
  server.use(http.get(fieldRecordsUrl.href, () => HttpResponse.json([])));

  render(<FieldRecords />, { wrapper: MemoryRouter });

  expect(await screen.findByText("No coastal records yet.")).toBeTruthy();
  expect(screen.queryByRole("list")).toBeNull();
});

it("allows retrying a failed request", async () => {
  server.use(
    http.get(
      fieldRecordsUrl.href,
      () => new HttpResponse(null, { status: 503 }),
    ),
  );

  render(<FieldRecords />, { wrapper: MemoryRouter });
  expect((await screen.findByRole("alert")).textContent).toBe(
    "The records could not be loaded.",
  );

  server.use(http.get(fieldRecordsUrl.href, () => HttpResponse.json(records)));
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));

  expect(await screen.findByText("ATL-TEST")).toBeTruthy();
  expect(screen.queryByRole("alert")).toBeNull();
});

it("handles incompatible data as a recoverable error", async () => {
  server.use(
    http.get(fieldRecordsUrl.href, () =>
      HttpResponse.json([{ ...records[0], observedOn: "2026-02-30" }]),
    ),
  );

  render(<FieldRecords />, { wrapper: MemoryRouter });

  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(screen.queryByRole("list")).toBeNull();
});
