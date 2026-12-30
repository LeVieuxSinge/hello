<script setup lang="ts">
import { language } from "#shared/data/mandarin";

defineProps<{ compact?: boolean }>();
const waving = shallowRef(false);
const greeting = language.greeting;
const idle = useTimeoutFn(() => {
    waving.value = false;
}, 2300, { immediate: false });

function wave() {
    waving.value = true;
    idle.start();
}

function reset() {
    idle.stop();
    waving.value = false;
}
</script>

<template>
    <button
        class="brand"
        :class="{ waving, compact }"
        type="button"
        :aria-label="`Hello, ${greeting.text} (${greeting.pinyin})`"
        @click="wave"
        @pointerleave="reset"
        @blur="reset"
        @keydown.esc="reset"
    >
        <span
            class="hand"
            aria-hidden="true"
        >👋</span>
        <span
            class="words"
            aria-hidden="true"
        >
            <span class="name">Hello</span>
            <span class="greeting">
                <span
                    class="hanzi"
                    lang="zh-Hans"
                >{{ greeting.text }}</span>
                <span class="small">{{ greeting.pinyin }}</span>
            </span>
        </span>
    </button>
</template>

<style scoped>
.brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    width: 140px;
    overflow: hidden;
    border-radius: 10px;
    text-align: left;
    transition: width var(--rail) var(--ease);
}
.brand.compact { width: 48px; }
.hand {
    font-size: 31px;
    width: 48px;
    flex: none;
    text-align: center;
    transform-origin: 72% 76%;
    line-height: 1;
}
.words {
    position: relative;
    flex: none;
    width: 84px;
    height: 44px;
    overflow: hidden;
    transition: opacity var(--fast) var(--fast);
}
.compact .words { opacity: 0; transition-delay: 0ms; }
.name, .greeting {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    transition: transform var(--normal) var(--ease), opacity var(--fast), filter var(--fast);
}
.name { font: 600 26px/1.3 var(--font-serif); letter-spacing: -.035em; }
.greeting { transform: translateY(100%); opacity: 0; filter: blur(2px); color: var(--muted); }
.greeting .hanzi { font-size: 19px; line-height: 24px; color: var(--ink); }
.brand:is(.waving, :focus-visible) .hand { animation: wave 650ms var(--ease); }
.brand:is(.waving, :focus-visible) .name { opacity: 0; transform: translateY(-100%); filter: blur(2px); }
.brand:is(.waving, :focus-visible) .greeting { opacity: 1; transform: none; filter: none; }
@media (hover: hover) {
    .brand:hover .hand { animation: wave 650ms var(--ease); }
    .brand:hover .name { opacity: 0; transform: translateY(-100%); filter: blur(2px); }
    .brand:hover .greeting { opacity: 1; transform: none; filter: none; }
}
@keyframes wave {
    0%, 100% { transform: rotate(0); }
    18%, 60% { transform: rotate(-14deg); }
    39%, 81% { transform: rotate(12deg); }
}
@media (max-width: 760px) {
    .brand { width: 132px; gap: 4px; }
    .hand { font-size: 28px; width: 36px; }
}
</style>
