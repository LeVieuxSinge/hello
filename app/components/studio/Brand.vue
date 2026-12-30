<script setup lang="ts">
import { language } from "#shared/data/mandarin";
import { tv } from "tailwind-variants";

const brand = tv({
    slots: {
        root: "group inline-flex h-11 w-35 items-center gap-2 overflow-hidden rounded-[10px] text-start transition-[width] duration-320 ease-studio max-desktop:w-33 max-desktop:gap-1",
        hand: "w-12 shrink-0 origin-[72%_76%] text-center text-[31px] leading-none group-hover:animate-wave max-desktop:w-9 max-desktop:text-[28px]",
        words: "relative h-11 w-21 shrink-0 overflow-hidden transition-opacity delay-150",
        name: "absolute inset-0 flex items-center font-serif text-[26px] leading-[1.3] font-semibold tracking-[-.035em] transition duration-240 ease-studio group-hover:-translate-y-full group-hover:opacity-0 group-hover:blur-[2px]",
        greeting: "absolute inset-0 flex translate-y-full flex-col justify-center text-muted opacity-0 blur-[2px] transition duration-240 ease-studio group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-none",
    },
    variants: {
        compact: {
            true: { root: "w-12", words: "opacity-0 delay-0" },
        },
        waving: {
            true: {
                hand: "animate-wave",
                name: "-translate-y-full opacity-0 blur-[2px]",
                greeting: "translate-y-0 opacity-100 blur-none",
            },
        },
    },
});

const props = defineProps<{ compact?: boolean }>();
const waving = shallowRef(false);
const styles = computed(() => brand({ compact: props.compact, waving: waving.value }));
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
        :class="styles.root()"
        type="button"
        :aria-label="`Hello, ${greeting.text} (${greeting.pinyin})`"
        @click="wave"
        @pointerleave="reset"
        @focus="wave"
        @blur="reset"
        @keydown.esc="reset"
    >
        <span
            :class="styles.hand()"
            aria-hidden="true"
        >👋</span>
        <span
            :class="styles.words()"
            aria-hidden="true"
        >
            <span :class="styles.name()">Hello</span>
            <span :class="styles.greeting()">
                <span
                    class="font-hanzi text-[19px] leading-6 font-medium text-default"
                    lang="zh-Hans"
                >{{ greeting.text }}</span>
                <span class="text-caption">{{ greeting.pinyin }}</span>
            </span>
        </span>
    </button>
</template>
