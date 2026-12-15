import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const httpUrl = "http://127.0.0.1:4176";

test("opens a record with the keyboard and returns focus to the listing", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Coastal records" })
    .click();

  const record = page.getByRole("link", { name: /ATL-021/ });
  await record.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/records\/ATL-021$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("heading", { name: "North Head" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The walk" })).toBeVisible();
  await expect(page).toHaveTitle("North Head · Field Journal");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page
    .getByRole("link", { name: "Back to coastal records" })
    .last()
    .click();
  await expect(page).toHaveURL(/\/#records$/);
  await expect(
    page.getByRole("region", { name: "Coastal records" }),
  ).toBeFocused();
  await expect(record).toBeInViewport();
});

test("opens and reloads any static record directly, with localized details", async ({
  page,
}) => {
  await page.goto(`${httpUrl}/records/ATL-013`);
  await expect(
    page.getByRole("heading", { name: "The Slate Pools" }),
  ).toBeVisible();
  await page.getByRole("combobox", { name: "Language" }).selectOption("pt-BR");
  await expect(page).toHaveTitle("Piscinas de Ardósia · Caderno de Campo");
  await expect(page.getByText("1,6 km")).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Piscinas de Ardósia" }),
  ).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Quando a maré baixou/,
  );

  await page
    .getByRole("link", { name: "Voltar aos registros da costa" })
    .first()
    .click();
  await expect(page).toHaveTitle("Caderno de Campo");
  await expect(
    page.getByRole("region", { name: "Registros da costa" }),
  ).toBeFocused();
  for (const [id, title] of [
    ["ATL-014", "Ponta das Falésias"],
    ["ATL-012", "Trilha dos Tojos"],
  ]) {
    await page.getByRole("link", { name: new RegExp(id) }).click();
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/\/#records$/);
  }
});

test.describe("mobile record navigation", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    locale: "pt-BR",
  });

  test("returns to the visible list even when the records reload slowly", async ({
    page,
  }) => {
    await page.goto(`${httpUrl}/records/ATL-014`);
    await expect(
      page.getByRole("heading", { name: "Ponta das Falésias" }),
    ).toBeVisible();

    let releaseResponse!: () => void;
    const responsePending = new Promise<void>((resolve) => {
      releaseResponse = resolve;
    });
    await page.route(
      "**/api/field-records.json",
      async (route) => {
        await responsePending;
        await route.continue();
      },
      { times: 1 },
    );

    await page
      .getByRole("banner")
      .getByRole("link", { name: "Registros da costa" })
      .tap();
    await expect(page.getByRole("status")).toHaveText("Carregando registros…");
    releaseResponse();

    const record = page.getByRole("link", { name: /ATL-012/ });
    await expect(record).toBeInViewport();
    await record.tap();
    await expect(
      page.getByRole("heading", { name: "Trilha dos Tojos" }),
    ).toBeVisible();
  });
});

test("provides a way back when a record is missing", async ({ page }) => {
  await page.goto(`${httpUrl}/records/UNKNOWN`);
  await expect(
    page.getByRole("heading", { name: "Record not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to coastal records" }).click();
  await expect(page).toHaveURL(/\/#records$/);
  await expect(
    page.getByRole("heading", { name: "Coastal records" }),
  ).toBeInViewport();
});

test("retries loading a detail and supports entries with the original API fields", async ({
  page,
}) => {
  const url = "**/api/field-records.json";
  await page.route(url, (route) =>
    route.fulfill({
      json: [
        {
          id: "CUSTOM-001",
          kind: "headland",
          observedOn: "2026-06-01",
          distanceKm: 2,
        },
      ],
    }),
  );
  // Let the first matching route fail, then serve a record using the original schema.
  await page.route(url, (route) => route.fulfill({ status: 503 }), {
    times: 1,
  });
  await page.goto(`${httpUrl}/records/CUSTOM-001`);
  await expect(page.getByRole("alert")).toHaveText(
    "The records could not be loaded.",
  );
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(
    page.getByRole("heading", { name: "Headland · CUSTOM-001" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "About this type of site" }),
  ).toBeVisible();
});
