<script setup lang="ts">
import { language } from "#shared/data/mandarin";

defineProps<{ compact?: boolean }>();
const open = shallowRef(false);
</script>

<template>
    <UPopover
        v-model:open="open"
        :content="{ align: compact ? 'end' : 'start', sideOffset: 8 }"
    >
        <StudioRailHint
            :disabled="!compact || open"
            :text="`${language.name} · ${language.script}`"
        >
            <button
                type="button"
                class="language"
                :class="{ compact, open }"
                :aria-label="`Learning language, ${language.name}`"
            >
                <span
                    class="flag"
                    aria-hidden="true"
                />
                <span class="language-text">
                    <strong>{{ language.name }}</strong>
                    <span class="muted small">{{ language.script }}</span>
                </span>
                <UIcon
                    name="i-lucide-chevron-down"
                    class="chevron size-4"
                />
            </button>
        </StudioRailHint>

        <template #content>
            <div class="picker">
                <div class="between">
                    <h3>Learning language</h3>
                    <UButton
                        icon="i-lucide-x"
                        class="icon-action"
                        aria-label="Close language picker"
                        @click="open = false"
                    />
                </div>
                <button
                    type="button"
                    class="language"
                    @click="open = false"
                >
                    <span
                        class="flag"
                        aria-hidden="true"
                    />
                    <span class="language-text">
                        <strong>{{ language.name }}</strong>
                        <span class="muted small">{{ language.script }}</span>
                    </span>
                    <UIcon
                        name="i-lucide-check"
                        class="size-5"
                    />
                </button>
                <p class="muted small">
                    Each language has its own lessons, saved words and progress.
                </p>
            </div>
        </template>
    </UPopover>
</template>

<style scoped>
.language {
    position: relative;
    width: 100%;
    height: 56px;
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) 16px;
    align-items: center;
    padding-right: 10px;
    color: var(--muted);
    border-radius: 13px;
    text-align: left;
}
.language::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--control-shadow);
    transition: inset var(--rail) var(--ease), border-color var(--fast), background-color var(--fast);
}
.language:is(:hover, .open)::before { border-color: var(--control-border); }
.language.open::before, .picker .language::before { background: var(--jade-soft); }
.language > * { position: relative; }
.flag {
    justify-self: center;
    width: 30px;
    height: 20px;
    border-radius: 4px;
    background: #de2910;
    color: #ffde00;
    font-family: system-ui, sans-serif;
    line-height: 1;
}
.flag::before, .flag::after { content: "★"; position: absolute; }
.flag::before { top: 0; left: 1px; font-size: 11px; }
.flag::after {
    top: 0;
    left: 9px;
    font-size: 4px;
    text-shadow: 2px 3px, 2px 6px, 0 9px;
}
.language-text {
    display: grid;
    gap: 1px;
    overflow: hidden;
    white-space: nowrap;
    transition: opacity var(--fast) var(--fast);
}
.language-text strong { color: var(--ink); font-weight: 600; }
.chevron { transition: transform var(--normal) var(--ease), opacity var(--fast) var(--fast); }
.open .chevron { transform: rotate(180deg); }
.compact::before { inset-block: 4px; }
.compact .language-text, .compact .chevron { opacity: 0; transition-delay: 0ms; }
.picker { width: min(304px, calc(100vw - 32px)); padding: 16px; display: grid; gap: 14px; }
.picker .language { color: var(--jade-text); grid-template-columns: 48px minmax(0, 1fr) 20px; }
@media (max-width: 760px) {
    .compact { width: 40px; height: 40px; grid-template-columns: 40px; padding: 0; }
    .compact::before { inset: 0; }
    .compact .language-text, .compact .chevron { display: none; }
}
</style>
