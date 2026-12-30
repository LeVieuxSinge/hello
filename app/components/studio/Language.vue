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
        <button
            type="button"
            class="language"
            :class="{ compact }"
            :aria-label="`Learning language, ${language.name}`"
        >
            <span
                class="badge hanzi"
                lang="zh-Hans"
            >汉</span>
            <span class="language-text">
                <strong>{{ language.name }}</strong>
                <span class="muted small">{{ language.script }}</span>
            </span>
            <UIcon
                name="i-lucide-chevron-down"
                class="size-4"
            />
        </button>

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
                        class="badge hanzi"
                        lang="zh-Hans"
                    >汉</span>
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
    background: var(--jade-soft);
    width: 100%;
    height: 64px;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 10px;
    color: var(--jade-text);
    border-radius: 13px;
    text-align: left;
    transition: filter var(--fast);
}
.language:hover { filter: brightness(.97); }
.badge { display: grid; place-items: center; width: 32px; height: 32px; background: var(--surface); border-radius: 10px; font-size: 18px; flex: none; }
.language-text { flex: 1; display: grid; gap: 2px; white-space: nowrap; }
.language-text strong { color: var(--ink); font-weight: 600; }
.compact { width: 44px; height: 44px; padding: 6px; }
.compact .language-text, .compact > :last-child { display: none; }
.picker { width: min(304px, calc(100vw - 32px)); padding: 16px; display: grid; gap: 14px; }
</style>
