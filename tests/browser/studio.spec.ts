import { expect, test } from "@playwright/test";

test("navigation, language picker, shortcuts and practice screens", async ({ page, isMobile }) => {
    await page.goto("./");
    await expect(page.getByRole("button", { name: /Switch to (light|dark) mode/ })).toHaveCount(0);
    const brand = page.getByRole("button", { name: /^Hello,/ });
    await brand.click();
    await expect(brand.getByText("你好", { exact: true })).toBeInViewport();
    const picker = page.getByRole("button", { name: "Learning language, Mandarin" });
    await picker.click();
    await expect(page.getByRole("heading", { name: "Learning language" })).toBeVisible();
    await page.getByRole("button", { name: "Close language picker" }).click();
    if (!isMobile) {
        const rail = page.getByRole("complementary");
        const search = rail.getByRole("button", { name: "Search", exact: true });
        const checklist = rail.getByRole("button", { name: /Get Started/ });
        const controls = picker.or(rail.getByRole("link")).or(checklist).or(search);
        await expect(rail.getByRole("link").locator("kbd")).toHaveCount(0);
        await expect(search.locator("kbd")).toHaveCount(2);
        await expect(rail.getByRole("status")).toHaveCount(0);
        const tallScreen = page.viewportSize()!.height >= 756;
        await expect(checklist).toHaveAttribute("aria-expanded", String(tallScreen));
        if (!tallScreen) await checklist.click();
        await expect(rail.getByRole("button", { name: "Choose a lesson" })).toBeVisible();
        await checklist.click();
        await expect(checklist).toHaveAttribute("aria-expanded", "false");
        await checklist.click();
        await expect(rail.getByRole("button", { name: "Choose a lesson" })).toBeVisible();
        const heights = () => controls.evaluateAll(items => items.map(item => item.getBoundingClientRect().height));
        const expandedHeights = await heights();
        await expect(picker.locator("img")).toBeInViewport();
        await expect(picker.locator("[class~='i-lucide:chevron-down']")).toBeInViewport();
        await page.getByRole("button", { name: "Collapse sidebar" }).click();
        await expect(rail).toHaveCSS("width", "80px");
        expect(await heights()).toEqual(expandedHeights);
        await search.hover();
        await expect(page.getByRole("tooltip", { name: /Search/ })).toBeVisible();
        await brand.hover();
        const expand = page.getByRole("button", { name: "Expand sidebar" });
        expect((await expand.boundingBox())!.y).toBeGreaterThan((await brand.boundingBox())!.y);
        await page.getByRole("link", { name: "Practice", exact: true }).focus();
        await expect(page.getByRole("tooltip", { name: "Practice G P" })).toBeVisible();
        await page.reload();
        await expand.click();
        await expect(rail).toHaveCSS("width", "272px");
        expect(await heights()).toEqual(expandedHeights);
    }
    await page.getByRole("link", { name: "Practice", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Practice", exact: true })).toBeVisible();
    await page.getByRole("link", { name: /Characters/ }).click();
    await page.getByRole("button", { name: "Trace" }).click();
    await expect(page.getByRole("img", { name: "Trace the strokes for tea" }).locator("svg")).toBeVisible();
    await page.getByRole("button", { name: "Memory" }).click();
    await expect(page.getByRole("img", { name: "Write tea from memory" }).locator("svg")).toBeVisible();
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

test("the command palette groups destinations, prioritizes exact words and changes settings", async ({ page }) => {
    await page.goto("./library");
    const palette = page.getByRole("dialog", { name: "Search" });
    const search = palette.getByRole("searchbox");
    const options = palette.getByRole("option");
    await page.getByRole("textbox", { name: "Search by word, pinyin or meaning" }).focus();
    await page.keyboard.press("Control+k");
    await expect(search).toBeFocused();
    for (const group of ["Navigation", "Quick settings", "Courses & lessons", "Rules", "Words", "Practice tools"]) {
        await expect(palette.getByText(group, { exact: true })).toBeAttached();
    }
    await search.press("End");
    await expect(options.last()).toBeInViewport();
    await expect(search).toBeInViewport();
    await search.press("Home");
    await expect(options.first()).toBeInViewport();
    for (const query of ["茶", "tea", "chá", "cha"]) {
        await search.fill(query);
        await expect(options.first()).toContainText("茶");
    }
    await search.press("Enter");
    await expect(page).toHaveURL(/\/library\/tea$/);
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await expect(search).toHaveValue("");
    await search.fill("pinyin");
    await palette.getByRole("option", { name: /Show pinyin/ }).click();
    await expect(palette).toBeHidden();
    await page.keyboard.press("Control+k");
    await search.fill("dark");
    await expect(options).toHaveCount(1);
    await palette.getByRole("option", { name: /Settings/ }).click();
    await expect(page.getByRole("switch", { name: "Show pinyin" })).not.toBeChecked();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.keyboard.press("Control+k");
    await search.fill("progress");
    await palette.getByRole("option", { name: /Progress/ }).click();
    await expect(page.getByRole("main").getByRole("status")).toContainText("Progress saved locally");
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
    const sizes = () => light.or(dark).evaluateAll(items => items.map(item => [item.clientWidth, item.clientHeight]));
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
    await page.keyboard.press("Control+k");
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(1);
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
    await page.goto("./settings");
    const voice = page.getByLabel("Voice", { exact: true });
    await expect(voice).toHaveText("Automatic");
    await voice.click();
    await page.getByPlaceholder("Find a voice").fill("Mandarin");
    await page.getByRole("option", { name: "Mandarin" }).click();
    await expect(voice).toHaveText("Mandarin");
    await voice.click();
    await page.getByRole("option", { name: "Automatic" }).click();
    await expect(voice).toHaveText("Automatic");
    const speed = page.getByRole("combobox", { name: "Playback speed" });
    await speed.click();
    await page.getByRole("option", { name: "0.85×" }).click();
    await expect(speed).toHaveText("0.85×");
    await speed.click();
    await page.getByRole("option", { name: "1×", exact: true }).click();
    await page.getByRole("link", { name: "Learn", exact: true }).click();
    await page.getByRole("link", { name: /Listen and repeat/ }).click();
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
    await page.getByRole("link", { name: "Progress", exact: true }).click();
    await expect(page.getByText(/Session only/)).toBeVisible();
});
