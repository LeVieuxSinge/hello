<script setup lang="ts">
import { navigation, guide } from "#shared/data/studio";

const route = useRoute();
const { state, preference, temporary, saving } = useLearning();
const { showGuide } = useStudio();
const collapsed = computed(() => state.value.preferences.collapsed);
const finished = computed(() => state.value.guide.length === guide.length);
const active = (path: string) => route.path === path || (path !== "/" && route.path.startsWith(path + "/"));
const progress = computed(() => state.value.guide.length / guide.length * 100);

function toggle() {
    preference("collapsed", !collapsed.value);
}
</script>

<template>
    <aside
        class="rail"
        :class="{ collapsed }"
        aria-label="Learning studio"
    >
        <div class="rail-header">
            <StudioBrand v-if="!collapsed" />
            <button
                class="rail-toggle"
                :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
                :aria-expanded="!collapsed"
                type="button"
                @click="toggle"
            >
                <span
                    v-if="collapsed"
                    class="hand"
                    aria-hidden="true"
                >👋</span>
                <UIcon
                    :name="collapsed ? 'i-lucide-panel-left-open' : 'i-lucide-panel-left-close'"
                    class="toggle-icon"
                />
            </button>
        </div>
        <StudioLanguage :compact="collapsed" />
        <nav
            class="links"
            aria-label="Primary"
        >
            <NuxtLink
                v-for="item in navigation"
                :key="item.path"
                :to="item.path"
                :class="{ selected: active(item.path) }"
                :aria-current="active(item.path) ? 'page' : undefined"
                :aria-label="item.name"
                :title="collapsed ? item.name : undefined"
            >
                <UIcon
                    :name="item.icon"
                    class="size-5 shrink-0"
                />
                <span class="rail-label">{{ item.name }}</span>
            </NuxtLink>
        </nav>
        <div class="rail-bottom">
            <NuxtLink
                to="/settings"
                class="settings"
                :class="{ selected: active('/settings') }"
                aria-label="Settings"
                :title="collapsed ? 'Settings' : undefined"
            >
                <UIcon
                    name="i-lucide-settings"
                    class="size-5 shrink-0"
                />
                <span class="rail-label">Settings</span>
            </NuxtLink>
            <section
                class="guide-card"
                aria-label="Get Started"
            >
                <button
                    type="button"
                    class="guide-button"
                    :title="collapsed ? 'Get Started' : undefined"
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
                <div
                    v-if="!finished && !collapsed"
                    class="checklist"
                >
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
            </section>
            <div
                v-if="!collapsed"
                class="local small muted"
            >
                <UIcon
                    name="i-lucide-circle-check"
                    class="size-4 text-[var(--jade-text)]"
                />
                {{ temporary ? "Session only" : saving ? "Saving progress…" : "Progress saved locally" }}
            </div>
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
    padding: 20px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    gap: 24px;
    transition: width var(--rail) var(--ease) var(--fast), padding var(--rail) var(--ease) var(--fast);
}
.rail > * { flex-shrink: 0; }
.rail.collapsed { width: 80px; padding-inline: 18px; }
.rail-header { min-height: 44px; position: relative; }
.rail-toggle {
    position: absolute;
    top: 0;
    right: 0;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    color: var(--muted);
    transition: background var(--fast), color var(--fast);
}
.rail-toggle:hover, .rail-toggle:focus-visible { color: var(--jade-text); background: var(--jade-soft); }
.collapsed .rail-toggle { animation: rail-close var(--rail) var(--ease); }
.toggle-icon { width: 20px; height: 20px; grid-area: 1 / 1; transition: opacity var(--fast), transform var(--normal); }
.hand { grid-area: 1 / 1; font-size: 31px; line-height: 1; transition: opacity var(--fast), transform var(--normal); }
.collapsed .toggle-icon { opacity: 0; transform: translateX(12px); }
.collapsed .rail-toggle:is(:hover, :focus-visible) .hand { opacity: 0; transform: translateX(-10px); }
.collapsed .rail-toggle:is(:hover, :focus-visible) .toggle-icon { opacity: 1; transform: none; }
@keyframes rail-close {
    0% { transform: translateX(140px); }
    55%, 100% { transform: translateX(0); }
}
.links { display: grid; gap: 4px; }
.links a, .settings {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 44px;
    border-radius: 12px;
    padding-inline: 12px;
    color: var(--muted);
    font-weight: 500;
    overflow: hidden;
    transition: background var(--fast), color var(--fast);
}
.links a:hover, .settings:hover, .checklist button:hover, .guide-button:hover, .links .selected, .settings.selected {
    background: var(--jade-soft);
    color: var(--jade-text);
}
.rail-label { white-space: nowrap; transition: opacity var(--fast) var(--rail); }
.collapsed .rail-label { opacity: 0; transition-delay: 0ms; }
.rail-bottom { margin-top: auto; display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
.guide-card { overflow: hidden; background: var(--surface); box-shadow: var(--shadow); border-radius: 17px; border: 1px solid var(--line); }
.guide-button, .checklist button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 12px;
    text-align: left;
    width: 100%;
    line-height: 20px;
    white-space: nowrap;
}
.guide-button { height: 46px; font-size: 14px; font-weight: 600; }
.guide-button:focus-visible, .checklist button:focus-visible { outline-offset: -3px; }
.checklist { padding-block: 6px 10px; border-top: 1px solid var(--line); }
.checklist button { height: 38px; font-size: 13px; font-weight: 500; }
.ring, .empty, .done { display: inline-grid; place-items: center; border-radius: 50%; flex-shrink: 0; }
.ring { background: conic-gradient(var(--jade) var(--amount), var(--track) 0); width: 18px; height: 18px; }
.ring::after { content: ""; width: 14px; height: 14px; background: var(--surface); border-radius: inherit; }
.empty, .done { width: 16px; height: 16px; }
.empty { border: 2px solid var(--track); }
.done { background: var(--jade); color: var(--on-jade); padding: 2px; }
.local { display: flex; gap: 8px; align-items: center; padding-top: 16px; border-top: 1px solid var(--line); white-space: nowrap; }
.collapsed .guide-card { border-radius: 12px; }
.collapsed .guide-button { height: 42px; padding-inline: 11px; }
.mobile-top, .mobile-bar { display: none; }
@media (max-height: 790px) {
    .rail { gap: 16px; padding-block: 16px; }
    .rail-bottom { gap: 8px; }
    .checklist button { height: 34px; }
    .local { padding-top: 10px; }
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
