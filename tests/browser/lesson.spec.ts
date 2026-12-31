import { expect, test, type Page } from "@playwright/test";

const button = (page: Page, name: string | RegExp) => page.getByRole("button", { name });
const link = (page: Page, name: string | RegExp) => page.getByRole("link", { name });
const next = (page: Page) => button(page, "Continue").click();
const activity = (page: Page, number: number) => expect(page.getByText(`Activity ${number} of 7`)).toBeVisible();
const progress = (page: Page, label: string) => expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuetext", label);

async function finish(page: Page) {
    await button(page, /你喝茶吗/).click();
    await next(page);
    await activity(page, 6);
    await next(page);
    await activity(page, 7);
    const bank = page.getByLabel("Available words");
    await bank.getByRole("button", { name: /^我/ }).click();
    await bank.getByRole("button", { name: /^想要/ }).click();
    await expect(button(page, "Remove would like")).toBeVisible();
    await page.reload();
    await expect(button(page, "Remove I / me")).toBeVisible();
    await expect(button(page, "Remove would like")).toBeVisible();
    await bank.getByRole("button", { name: /^一杯/ }).click();
    await bank.getByRole("button", { name: /^茶/ }).click();
    await button(page, "Finish lesson").click();
    await expect(page.getByRole("heading", { name: "Lesson complete" })).toBeVisible();
}

test("complete the café lesson, resume, try the grammar quiz and review", async ({ page }) => {
    await page.goto("./");
    await link(page, "Start lesson").click();
    await activity(page, 1);
    await button(page, "Save tea").click();
    await next(page);
    await button(page, /茶/).click();
    await expect(button(page, "Continue")).toBeDisabled();
    await button(page, /水/).click();
    await next(page);
    await activity(page, 3);
    await next(page);
    await button(page, /咖啡/).click();
    await next(page);
    await activity(page, 5);
    await link(page, "Exit lesson").click();
    await expect(link(page, "Continue lesson")).toBeVisible();
    await page.reload();
    await progress(page, "4 of 7 activities");
    await link(page, "Continue lesson").click();
    await activity(page, 5);
    await button(page, /你喝茶。/).click();
    await link(page, "View rule").click();
    await button(page, "Try a quiz").click();
    await button(page, /你喝水吗/).click();
    await expect(page.getByText("That’s right.")).toBeVisible();
    await link(page, "Back to lesson").click();
    await expect(page.getByText("Try again.")).toBeVisible();
    await finish(page);
    await progress(page, "7 of 7 activities");
    await link(page, "Review words").click();
    await button(page, "Show answer").click();
    await button(page, "Practice again").click();
    await expect(page.getByText("6 left")).toBeVisible();
    await button(page, "Show answer").click();
    await button(page, "I remembered").click();
    await expect(page.getByText("5 left")).toBeVisible();
    await link(page, "Home").click();
    await link(page, "Replay lesson").click();
    await activity(page, 1);
    await next(page);
    await activity(page, 2);
    await progress(page, "7 of 7 activities");
});

test("different browsers keep prior study and local completions separate", async ({ page, browser }) => {
    await page.goto("./learn");
    await button(page, "Skip seen content").click();
    await page.getByRole("radio", { name: /5. Recognize/ }).check();
    await button(page, "Start at activity 5").click();
    await activity(page, 5);
    await page.reload();
    await progress(page, "4 previously studied · 0 completed here");
    await finish(page);
    await progress(page, "4 previously studied · 3 completed here");
    await link(page, "Back to Home").click();
    await link(page, "View progress").click();
    await link(page, /Recognize a drink/).click();
    await button(page, /水/).click();
    await next(page);
    await progress(page, "3 previously studied · 4 completed here");
    await link(page, "Progress").click();
    await expect(page.getByText("First lesson complete")).toBeVisible();
    await button(page, "Undo skip").first().click();
    await progress(page, "2 previously studied · 4 completed here");
    await expect(page.getByText("1 activity remaining")).toBeVisible();
    const other = await browser.newPage();
    await other.goto("http://127.0.0.1:4173/hello/");
    await expect(link(other, "Start lesson")).toBeVisible();
    await other.close();
});

test("library, guide, theme and a second tab share saved state", async ({ page, context, isMobile }) => {
    await page.goto("./");
    await expect(link(page, "Start lesson")).toBeVisible();
    if (isMobile) await button(page, /Get Started/).click();
    else {
        if (page.viewportSize()!.height < 756) await button(page, /Get Started/).click();
        await button(page, "Choose a lesson").click();
    }
    for (let i = 0; i < 3; i++) await button(page, "Next").click();
    await button(page, "Done").click();
    await expect(button(page, /Get Started ✓/)).toBeVisible();
    await link(page, /^Settings$/).click();
    await page.getByRole("button", { name: "Dark", exact: true }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await link(page, /^Library$/).click();
    await page.getByRole("textbox").fill("cha");
    await link(page, /chá/).click();
    const second = await context.newPage();
    await second.goto("./");
    await expect(link(second, "Start lesson")).toBeVisible();
    await button(page, "Save").click();
    await button(page, "Add to Smart Review").click();
    await expect(link(second, "Start review")).toBeVisible();
    await link(second, "Start lesson").click();
    await next(second);
    await link(second, "Exit lesson").click();
    await expect(second.getByText("3 items to revisit")).toBeVisible();
    await button(page, "Saved").click();
    await expect(button(page, /In review/)).toBeVisible();
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(button(page, "Save")).toBeVisible();
    await expect(button(page, /In review/)).toBeVisible();
});

test("no durable storage or microphone still allows learning", async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, "indexedDB", { value: undefined });
        Object.defineProperty(window, "speechSynthesis", { value: undefined });
        Object.defineProperty(navigator, "mediaDevices", { value: undefined });
    });
    await page.goto("./learn/ordering-a-drink?activity=repeat");
    await expect(page.getByText(/can’t save your progress/)).toBeVisible();
    await expect(page.getByText(/No Mandarin voice available/)).toBeVisible();
    await button(page, "Record").click();
    await expect(page.getByText(/Recording isn’t available/)).toBeVisible();
    await next(page);
    await activity(page, 7);
});
