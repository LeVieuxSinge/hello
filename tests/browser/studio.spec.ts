import { expect, test } from "@playwright/test";

test("navigation, language picker, theme and practice screens", async ({ page, isMobile }) => {
    await page.goto("./");
    const brand = page.getByRole("button", { name: /^Hello,/ });
    await brand.click();
    await expect(page.locator(".brand:visible .greeting")).toHaveCSS("opacity", "1");
    const picker = page.getByRole("button", { name: "Learning language, Mandarin" });
    await picker.click();
    await expect(page.getByRole("heading", { name: "Learning language" })).toBeVisible();
    await page.getByRole("button", { name: "Close language picker" }).click();
    if (!isMobile) {
        const rail = page.getByRole("complementary");
        const heights = () => rail.locator(".language, .links a, .guide-button, .local")
            .evaluateAll(items => items.map(item => item.getBoundingClientRect().height));
        const expandedHeights = await heights();
        await expect(rail.locator(".chevron")).toBeInViewport();
        await page.getByRole("button", { name: "Collapse sidebar" }).click();
        await expect(rail).toHaveCSS("width", "80px");
        expect(await heights()).toEqual(expandedHeights);
        await expect(rail.locator(".local .iconify")).toBeVisible();
        await brand.hover();
        const expand = page.getByRole("button", { name: "Expand sidebar" });
        expect((await expand.boundingBox())!.y).toBeGreaterThan((await brand.boundingBox())!.y);
        await page.getByRole("link", { name: "Practice", exact: true }).focus();
        await expect(page.getByRole("tooltip")).toContainText("Practice");
        await page.reload();
        await expand.click();
        await expect(rail).toHaveCSS("width", "224px");
        expect(await heights()).toEqual(expandedHeights);
    }
    await page.getByRole("link", { name: "Practice", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Practice", exact: true })).toBeVisible();
    await page.getByRole("link", { name: /Characters/ }).click();
    await page.getByRole("button", { name: "Trace" }).click();
    await expect(page.locator(".writing svg")).toBeVisible();
    await page.getByRole("button", { name: "Memory" }).click();
    await expect(page.locator(".writing svg")).toBeVisible();
    await page.getByRole("button", { name: "Recognize" }).click();
    await page.getByRole("button", { name: /茶/ }).filter({ hasText: "chá" }).click();
    await expect(page.getByText("That’s right.")).toBeVisible();
    await page.getByRole("link", { name: "Back to practice" }).click();
    await expect(page.getByRole("heading", { name: "Practice", exact: true })).toBeVisible();
    await page.getByRole("link", { name: /Vocabulary/ }).click();
    await page.getByRole("button", { name: /Show answer/ }).click();
    await page.getByRole("button", { name: "Next word" }).click();
    await expect(page.getByRole("button", { name: /水/ })).toBeVisible();
});

test("view shortcuts respect text entry and dialogs, and both appearance choices stay the same size", async ({ page }) => {
    await page.goto("./library");
    const search = page.getByRole("textbox");
    await search.pressSequentially("gs");
    await expect(search).toHaveValue("gs");
    await expect(page).toHaveURL(/\/library$/);
    await search.blur();
    await page.keyboard.press("g");
    await page.keyboard.press("s");
    const light = page.getByRole("button", { name: "Light", exact: true });
    const dark = page.getByRole("button", { name: "Dark", exact: true });
    await expect(light).toHaveAttribute("aria-pressed", "true");
    const sizes = () => page.locator(".appearance button").evaluateAll(items => items.map(item => [item.clientWidth, item.clientHeight]));
    const before = await sizes();
    expect(before[0]).toEqual(before[1]);
    await dark.click();
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    expect(await sizes()).toEqual(before);
    await page.getByRole("button", { name: "Reset progress" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("g");
    await page.keyboard.press("h");
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();
    await page.keyboard.press("g");
    await page.keyboard.press("h");
    await expect(page.getByRole("heading", { name: "Welcome to Hello" })).toBeVisible();
});

test("speech uses a Mandarin voice at both speeds and a rejected microphone allows continuation", async ({ page }) => {
    await page.addInitScript(() => {
        const spoken: { text: string; rate: number; lang: string }[] = [];
        Object.defineProperty(window, "spoken", { value: spoken });
        Object.defineProperty(window, "SpeechSynthesisUtterance", {
            value: class {
                constructor(public text: string) {}
            },
        });
        Object.defineProperty(window, "speechSynthesis", {
            value: {
                getVoices: () => [{ name: "Mandarin", voiceURI: "example", lang: "zh-CN" }],
                addEventListener() {},
                removeEventListener() {},
                cancel() {},
                speak(utterance: SpeechSynthesisUtterance) {
                    spoken.push({ text: utterance.text, rate: utterance.rate, lang: utterance.lang });
                    utterance.onstart?.(new Event("start") as SpeechSynthesisEvent);
                    utterance.onend?.(new Event("end") as SpeechSynthesisEvent);
                },
            },
        });
        Object.defineProperty(window, "MediaRecorder", { value: function MediaRecorder() {} });
        Object.defineProperty(navigator, "mediaDevices", {
            value: {
                getUserMedia: () => Promise.reject(new DOMException("Permission denied", "NotAllowedError")),
                addEventListener() {},
                removeEventListener() {},
            },
        });
    });
    await page.goto("./learn/ordering-a-drink?activity=repeat");
    await page.getByRole("button", { name: "Play audio" }).click();
    await page.getByRole("button", { name: "Play slowly" }).click();
    const spoken = await page.evaluate(() => Reflect.get(window, "spoken"));
    expect(spoken).toHaveLength(2);
    expect(spoken[0]).toMatchObject({ text: "你喝茶吗？", lang: "zh-CN", rate: 1 });
    expect(spoken[1].rate).toBeCloseTo(0.7);
    await page.getByRole("button", { name: "Record" }).click();
    await expect(page.getByText(/Microphone unavailable/)).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Activity 7 of 7")).toBeVisible();
});

test("failed storage writes leave the current lesson usable", async ({ page }) => {
    await page.addInitScript(() => {
        IDBObjectStore.prototype.put = () => {
            throw new DOMException("Storage full", "QuotaExceededError");
        };
    });
    await page.goto("./");
    await page.getByRole("link", { name: "Start lesson" }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText(/can’t save your progress/)).toBeVisible();
    await expect(page.getByText("Activity 2 of 7")).toBeVisible();
    await page.getByRole("button", { name: /水/ }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Activity 3 of 7")).toBeVisible();
});
