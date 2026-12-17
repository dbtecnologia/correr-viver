import { expect, test } from "@playwright/test";

test("landing page renders and core interactions work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Correr é/i })).toBeVisible({ timeout: 10_000 });
  await expect(page.getByText("Cada corredor.")).toBeVisible();
  await page.getByRole("button", { name: "Nunca corri. Posso participar?" }).click();
  await expect(page.getByText(/O primeiro passo é conversar/)).toBeVisible();
  await page.getByLabel("Seu nome").fill("Teste Correr Viver");
  await page.getByLabel("WhatsApp").fill("12999999999");
  await expect(page.getByRole("button", { name: /Quero fazer parte da Correr Viver/i })).toBeVisible();
});

test("mobile menu opens", async ({ page }) => {
  test.skip((await page.evaluate(() => window.innerWidth)) > 800, "mobile menu is only rendered on mobile");
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await expect(page.getByRole("link", { name: "Assessoria" }).last()).toBeVisible();
});
