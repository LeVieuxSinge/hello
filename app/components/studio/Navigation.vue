<script setup lang="ts">
import { navigation, guide } from "#shared/data/studio";

const route = useRoute();
const { state, preference, temporary, saving } = useLearning();
const { showGuide } = useStudio();
const destinations = [
    ...navigation,
    { name: "Settings", path: "/settings", icon: "i-lucide-settings", shortcut: "S" },
];
const collapsed = computed(() => state.value.preferences.collapsed);
const finished = computed(() => state.value.guide.length === guide.length);
const active = (path: string) => route.path === path || (path !== "/" && route.path.startsWith(path + "/"));
const progress = computed(() => state.value.guide.length / guide.length * 100);
const status = computed(() => temporary.value ? "Session only" : saving.value ? "Saving progress…" : "Progress saved locally");

function toggle() {
    preference("collapsed", !collapsed.value);
}

let goPressedAt = 0;
useEventListener("keydown", (event: KeyboardEvent) => {
    const previous = goPressedAt;
    goPressedAt = 0;
    const target = event.target;
    if (event.defaultPrevented || event.isComposing || event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, select, textarea, [role=textbox]"))) return;
    if (document.querySelector("[role=dialog][data-state=open], [role=alertdialog][data-state=open]")) return;

    const key = event.key.toUpperCase();
    if (key === "G") {
        goPressedAt = event.timeStamp;
        return;
    }
    if (!previous || event.timeStamp - previous > 1000) return;
    const destination = destinations.find(item => item.shortcut === key);
    if (destination) navigateTo(destination.path);
});
</script>

<template>
    <aside
        class="rail"
        :class="{ collapsed }"
        aria-label="Learning studio"
    >
        <div class="rail-header">
            <StudioRailHint
                text="Hello · 你好 (nǐ hǎo)"
                :disabled="!collapsed"
            >
                <StudioBrand :compact="collapsed" />
            </StudioRailHint>
            <StudioRailHint
                text="Expand sidebar"
                :disabled="!collapsed"
            >
                <button
                    class="rail-toggle"
                    :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
                    :aria-expanded="!collapsed"
                    type="button"
                    @click="toggle"
                >
                    <UIcon
                        :name="collapsed ? 'i-lucide-panel-left-open' : 'i-lucide-panel-left-close'"
                        class="size-5"
                    />
                </button>
            </StudioRailHint>
        </div>
        <StudioLanguage :compact="collapsed" />
        <nav
            class="links"
            aria-label="Primary"
        >
            <h2
                class="menu-title"
                :aria-hidden="collapsed"
            >
                <span class="rail-label">Main menu</span>
            </h2>
            <StudioRailHint
                v-for="item in destinations"
                :key="item.path"
                :text="item.name"
                :shortcut="item.shortcut"
                :disabled="!collapsed"
            >
                <NuxtLink
                    :to="item.path"
                    :class="{ selected: active(item.path) }"
                    :aria-current="active(item.path) ? 'page' : undefined"
                    :aria-label="item.name"
                    :aria-description="`Press G then ${item.shortcut}`"
                >
                    <UIcon
                        :name="item.icon"
                        class="size-5 shrink-0"
                    />
                    <span class="rail-label">{{ item.name }}</span>
                    <kbd
                        class="rail-label shortcut"
                        aria-hidden="true"
                    >G {{ item.shortcut }}</kbd>
                </NuxtLink>
            </StudioRailHint>
        </nav>
        <div class="rail-bottom">
            <section
                class="guide-card"
                aria-label="Get Started"
            >
                <StudioRailHint
                    :text="finished ? 'Get Started ✓' : `Get Started · ${state.guide.length} / ${guide.length}`"
                    :disabled="!collapsed"
                >
                    <button
                        type="button"
                        class="guide-button"
                        @click="showGuide()"
                    >
                        <span
                            v-if="!finished"
                            class="ring"
                            :style="{ '--amount': progress + '%' }"
                        />
                        <UIcon
                            v-else
                            name="i-lucide-circle-check"
                            class="size-5 text-[var(--jade-text)] shrink-0"
                        />
                        <span class="rail-label">Get Started{{ finished ? " ✓" : "" }}</span>
                        <span
                            v-if="!finished"
                            class="rail-label small muted ml-auto"
                        >{{ state.guide.length }} / {{ guide.length }}</span>
                    </button>
                </StudioRailHint>
                <div
                    v-if="!finished"
                    class="checklist"
                    :inert="collapsed"
                >
                    <div class="steps">
                        <button
                            v-for="(item, i) in guide"
                            :key="item.id"
                            type="button"
                            @click="showGuide(i)"
                        >
                            <UIcon
                                v-if="state.guide.includes(item.id)"
                                name="i-lucide-check"
                                class="done"
                            />
                            <span
                                v-else
                                class="empty"
                            />
                            {{ item.title }}
                        </button>
                    </div>
                </div>
            </section>
            <StudioRailHint
                :text="status"
                :disabled="!collapsed"
            >
                <div
                    class="local small muted"
                    role="status"
                    :tabindex="collapsed ? 0 : undefined"
                >
                    <UIcon
                        :name="temporary ? 'i-lucide-circle-alert' : saving ? 'i-lucide-save' : 'i-lucide-circle-check'"
                        class="size-4 shrink-0"
                        :class="temporary ? 'text-[var(--clay)]' : 'text-[var(--jade-text)]'"
                    />
                    <span class="rail-label">{{ status }}</span>
                </div>
            </StudioRailHint>
        </div>
    </aside>

    <header class="mobile-top">
        <StudioBrand />
        <StudioActions mobile />
    </header>
    <nav
        class="mobile-bar"
        aria-label="Mobile navigation"
    >
        <NuxtLink
            v-for="item in navigation"
            :key="item.path"
            :to="item.path"
            :class="{ selected: active(item.path) }"
            :aria-current="active(item.path) ? 'page' : undefined"
        >
            <span class="tab-icon"><UIcon
                :name="item.icon"
                class="size-5"
            /></span>
            {{ item.name }}
        </NuxtLink>
    </nav>
</template>

<style scoped>
.rail {
    position: sticky;
    top: 0;
    align-self: flex-start;
    width: 224px;
    flex: none;
    height: 100dvh;
    margin-block: -12px;
    padding: 20px 16px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    transition: width var(--rail) var(--ease);
}
.rail > * { flex-shrink: 0; }
.rail.collapsed { width: 80px; }
.rail-header {
    position: relative;
    height: 44px;
    margin-bottom: 24px;
    transition: margin-bottom var(--rail) var(--ease);
}
.rail-header::after {
    content: "";
    position: absolute;
    top: 92px;
    left: 8px;
    width: 32px;
    height: 1px;
    background: var(--line);
    pointer-events: none;
    opacity: 0;
    transition: opacity var(--fast);
}
.collapsed .rail-header { margin-bottom: 56px; }
.collapsed .rail-header::after { opacity: 1; transition-delay: var(--fast); }
.rail-toggle {
    position: absolute;
    top: 0;
    right: 0;
    width: 48px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    color: var(--muted);
    transition: top var(--rail) var(--ease), background-color var(--fast), color var(--fast);
}
.rail-toggle:hover, .rail-toggle:focus-visible { color: var(--jade-text); background: var(--jade-soft); }
.collapsed .rail-toggle { top: 44px; }
.links {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
    gap: 4px;
}
.menu-title {
    height: 20px;
    margin: 22px 0 6px;
    padding-inline: 14px;
    font-size: 13px;
    line-height: 20px;
    letter-spacing: normal;
    color: var(--muted);
    transition: height var(--rail) var(--ease), margin var(--rail) var(--ease);
}
/* The compact header uses the space freed by the heading and its margins. */
.collapsed .menu-title { height: 0; margin: 16px 0 0; }
.links a {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 48px;
    border: 1px solid transparent;
    border-radius: 12px;
    padding-inline: 13px;
    color: var(--muted);
    font-weight: 500;
    overflow: hidden;
    transition: background-color var(--fast), color var(--fast), border-color var(--fast), box-shadow var(--fast);
}
.links a:last-child { margin-top: auto; }
.links a:hover, .checklist button:hover, .guide-button:hover { background: var(--jade-soft); color: var(--jade-text); }
.links .selected {
    background: var(--surface);
    color: var(--jade-text);
    border-color: var(--control-border);
    box-shadow: var(--control-shadow);
    font-weight: 600;
}
.rail-label { white-space: nowrap; transition: opacity var(--fast) var(--fast); }
.collapsed .rail-label { opacity: 0; transition-delay: 0ms; }
.shortcut {
    margin-left: auto;
    font: 500 11px/18px var(--font-sans);
    letter-spacing: .04em;
    color: var(--muted);
    padding: 0 5px;
    border: 1px solid var(--line);
    border-radius: 6px;
}
.rail-bottom { display: grid; gap: 16px; margin-top: 16px; grid-template-columns: minmax(0, 1fr); }
.guide-card { overflow: hidden; background: var(--surface); box-shadow: var(--control-shadow); border-radius: 13px; border: 1px solid var(--line); }
.guide-button, .checklist button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 13px;
    text-align: left;
    width: 100%;
    line-height: 20px;
    white-space: nowrap;
}
.guide-button { height: 46px; font-size: 14px; font-weight: 600; overflow: hidden; }
.guide-button:focus-visible, .checklist button:focus-visible { outline-offset: -3px; }
.checklist {
    display: grid;
    grid-template-rows: 1fr;
    transition: grid-template-rows var(--rail) var(--ease), opacity var(--fast) var(--fast);
}
.collapsed .checklist { grid-template-rows: 0fr; opacity: 0; transition-delay: 0ms; }
.steps { min-height: 0; overflow: hidden; }
.steps::before, .steps::after { content: ""; display: block; height: 6px; }
.steps::before { border-top: 1px solid var(--line); }
.checklist button { height: 38px; font-size: 13px; font-weight: 500; }
.ring, .empty, .done { display: inline-grid; place-items: center; border-radius: 50%; flex-shrink: 0; }
.ring { background: conic-gradient(var(--jade) var(--amount), var(--track) 0); width: 20px; height: 20px; }
.ring::after { content: ""; width: 16px; height: 16px; background: var(--surface); border-radius: inherit; }
.empty, .done { width: 16px; height: 16px; }
.empty { border: 2px solid var(--track); }
.done { background: var(--jade); color: var(--on-jade); padding: 2px; }
.local {
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 12px 0 0 16px;
    height: 37px;
    border-top: 1px solid var(--line);
    overflow: hidden;
}
.mobile-top, .mobile-bar { display: none; }
@media (max-height: 820px) {
    .rail { padding-block: 12px; }
    .rail-bottom { margin-top: 8px; gap: 8px; }
    .checklist button { height: 34px; }
    .local { padding-top: 8px; height: 33px; }
}
@media (max-width: 760px) {
    .rail { display: none; }
    .mobile-top { display: flex; align-items: center; justify-content: space-between; padding: 0 12px 14px; }
    .mobile-bar {
        position: fixed;
        bottom: 0;
        inset-inline: 0;
        z-index: 20;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        background: var(--panel);
        border-top: 1px solid var(--line);
        padding-bottom: env(safe-area-inset-bottom);
    }
    .mobile-bar a {
        display: grid;
        place-content: center;
        justify-items: center;
        gap: 4px;
        color: var(--muted);
        height: 72px;
        font-size: 11px;
        font-weight: 500;
    }
    .mobile-bar .selected { color: var(--jade-text); }
    .tab-icon { width: 44px; height: 31px; display: grid; place-items: center; border-radius: 12px; }
    .selected .tab-icon { background: var(--jade-soft); }
}
@media (max-width: 358px) {
    .mobile-top { padding-inline: 4px; }
}
</style>
