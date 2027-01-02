import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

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
    await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
    await page.reload();
    await expect(button(page, "Remove I / me")).toBeVisible();
    await expect(button(page, "Remove would like")).toBeVisible();
    await bank.getByRole("button", { name: /^一杯/ }).click();
    await bank.getByRole("button", { name: /^茶/ }).click();
    await button(page, "Finish lesson").click();
    await expect(page.getByRole("heading", { name: "Lesson complete" })).toBeVisible();
}

test("complete the café lesson, resume, try the grammar quiz and review", async ({ page }) => {
    await page.goto("./learn/ordering-a-drink");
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
    await button(page, "Try again").click();
    await button(page, /你喝咖啡吗/).click();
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
    const cafe = page.getByRole("main").getByRole("link", { name: /Ordering a drink/ });
    await expect(cafe).toHaveCount(1);
    await cafe.click();
    await button(page, "Skip seen content").click();
    await page.getByRole("radio", { name: /5. Recognize/ }).check();
    await button(page, "Start at activity 5").click();
    await activity(page, 5);
    await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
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
    await link(page, /^茶 chá tea$/).click();
    const second = await context.newPage();
    await second.goto("./");
    await expect(link(second, "Start lesson")).toBeVisible();
    await button(page, "Save").click();
    await button(page, "Add to Smart Review").click();
    await expect(link(second, "Start review")).toBeVisible();
    await second.goto("./learn/ordering-a-drink");
    await activity(second, 1);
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

test("a first visit starts with a greeting and retains credit on replay", async ({ page }) => {
    await page.goto("./");
    await link(page, "Start lesson").click();
    await expect(page.getByRole("main").getByText("你好", { exact: true }).first()).toBeVisible();
    await button(page, "Try it").click();
    await button(page, /Hello$/).click();
    await next(page);
    await button(page, "I said it aloud").click();
    await next(page);
    await expect(link(page, "Read a syllable")).toBeVisible();
    await button(page, "Try again").click();
    await link(page, "Exit lesson").click();
    await page.goto("./progress");
    await expect(page.getByText("1 of 31 completed")).toBeVisible();
    await expect(page.getByText(/1 reflection/)).toBeVisible();
    await page.goto("./learn/say-hello");
    await button(page, "Show the greeting").click();
    await expect(page.getByText("你好吗？", { exact: true })).toBeVisible();
});

test("the captured café record migrates and restores the wrong answer after a rule visit", async ({ page }) => {
    const fixture = JSON.parse(await readFile(new URL("../fixtures/cafe-v1.json", import.meta.url), "utf8"));
    await page.goto("./");
    await expect(link(page, "Start lesson")).toBeVisible();
    await page.evaluate(legacy => new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("hello");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            const tx = request.result.transaction("progress", "readwrite");
            tx.objectStore("progress").put(legacy, "mandarin/ordering-a-drink");
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        };
    }), fixture);
    await page.reload();
    await expect(page.getByText("3 items to revisit")).toBeVisible();
    await link(page, "Continue lesson").click();
    await activity(page, 5);
    await progress(page, "2 previously studied · 2 completed here");
    await expect(page.getByText("Try again.")).toBeVisible();
    await link(page, "View rule").click();
    await link(page, "Back to lesson").click();
    await expect(page.getByText("Try again.")).toBeVisible();
    await expect(button(page, /你喝茶。/)).toHaveAttribute("aria-pressed", "true");
});

test("meeting practice hides the model and waits for composition before checking a restored draft", async ({ page }) => {
    await page.goto("./practice/meeting-time");
    await button(page, "Try it").click();
    await button(page, /Four$/).click();
    await next(page);
    const paper = button(page, "I practiced this character on paper");
    for (let i = 0; i < 7; i++) await paper.click();
    await expect(page.getByText("我们四点见。", { exact: true })).toHaveCount(0);
    await button(page, "I wrote it on paper").click();
    await expect(page.getByText("我们四点见。", { exact: true })).toBeVisible();
    await next(page);
    const field = page.getByRole("textbox");
    await field.fill("三点在学校见");
    await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
    await page.reload();
    await expect(field).toHaveValue("三点在学校见");
    await button(page, "Check message").click();
    await expect(page.getByText(/Check the hour and the place/)).toBeVisible();
    await button(page, "Try a new version").click();
    await field.evaluate((node: HTMLTextAreaElement) => {
        node.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
        node.value = "五点在学校见。";
        node.dispatchEvent(new InputEvent("input", { bubbles: true, isComposing: true, inputType: "insertCompositionText" }));
    });
    await expect(button(page, "Check message")).toBeDisabled();
    await field.dispatchEvent("compositionend");
    await button(page, "Check message").click();
    await expect(page.getByText("The message now confirms five at school.")).toBeVisible();
    await next(page);
    await expect(page.getByRole("heading", { name: "Practice complete" })).toBeVisible();
});

test("price labels change on retry and a revealed answer counts as guided", async ({ page }) => {
    await page.goto("./learn/ask-the-price?activity=understand");
    await button(page, /¥20/).click();
    await button(page, "Try a new version").click();
    await expect(page.getByText("二十块。", { exact: true })).toHaveCount(0);
    await button(page, /¥99/).click();
    await next(page);
    await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
    await page.goto("./progress");
    await expect(page.getByText(/1 independent · 1 guided/)).toBeVisible();
});

test("a unit opens with its own Beginner exchange and a related reading task", async ({ page }) => {
    await page.goto("./learn/intermediate-describe-what-is-happening");
    await expect(page.getByText(/your family has a cat/)).toBeVisible();
    await button(page, "Show examples").click();
    await expect(page.getByText("我家有猫。", { exact: true })).toBeVisible();
    await button(page, "Try it").click();
    await button(page, /The cat is sleeping/).click();
    await next(page);
    await expect(page.getByText("这只猫以前很小，现在长大了。", { exact: true })).toBeVisible();
    await button(page, /The cat has grown/).click();
    await next(page);
    await expect(page.getByRole("heading", { name: /Say this aloud/ })).toBeVisible();
});

test("the group update requires the actual details before self-assessment", async ({ page }) => {
    await page.goto("./learn/advanced-final?activity=confirm-time");
    await expect(page.getByText("活动三点开始。", { exact: true })).toBeVisible();
    await expect(page.getByText("学校通知：原定三点，现改为四点。", { exact: true })).toBeVisible();
    await button(page, /Four$/).click();
    await next(page);
    await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
    await page.goto("./learn/advanced-final?activity=group");
    const field = page.getByRole("textbox");
    await field.fill("你好");
    await button(page, "Check message").click();
    await expect(page.getByText(/Check these details before continuing/)).toBeVisible();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    await expect(button(page, "Continue")).toBeDisabled();
    await field.fill("大家四点在学校见，早点出发。");
    await button(page, "Check message").click();
    for (const item of await page.getByRole("checkbox").all()) await item.check();
    await next(page);
    await expect(page.getByRole("heading", { name: /Ask the organizer/ })).toBeVisible();
});

test("an Advanced revision retains the first draft across reload and requires an edit", async ({ page }) => {
    await page.goto("./learn/advanced-respond-to-feedback?activity=revise");
    const field = page.getByRole("textbox");
    const draft = "咖啡馆关门了。\n我们在图书馆见了面。\n下次会提前确认地点。";
    await field.fill(draft.replaceAll("\n", ""));
    await button(page, "Check message").click();
    await expect(page.getByText(/3 short paragraphs/)).toBeVisible();
    await field.fill(draft);
    await button(page, "Check message").click();
    await expect(page.getByText(/Edit your draft above/)).toBeVisible();
    await expect(button(page, "Continue")).toBeDisabled();
    await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
    await page.reload();
    await expect(field).toHaveValue(draft);
    await field.fill(draft.replace("下次", "谢谢你的建议。下次"));
    await button(page, "Check message").click();
    await expect(page.getByText(draft, { exact: true })).toBeVisible();
    await expect(page.getByRole("checkbox")).toHaveCount(5);
    for (const item of await page.getByRole("checkbox").all()) await item.check();
    await next(page);
    await expect(page.getByRole("heading", { name: "Lesson complete" })).toBeVisible();
});

test("topic practice records reading when a Mandarin voice is unavailable", async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, "speechSynthesis", { value: undefined });
    });
    await page.goto("./practice");
    await button(page, "Start practice").click();
    await expect(page.getByText("Reading practice", { exact: true })).toBeVisible();
    await button(page, /What’s your name/).click();
    await next(page);
    await button(page, "Finish practice").click();
    await page.goto("./progress");
    await expect(page.getByText("reading", { exact: true })).toBeVisible();
    await expect(page.getByText(/1 independent/)).toBeVisible();
    await expect(page.getByText("0 of 31 completed")).toBeVisible();
});
