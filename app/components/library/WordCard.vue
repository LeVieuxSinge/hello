<script setup lang="ts">
import type { Word } from "#shared/types/learning";
import { tv } from "tailwind-variants";

const wordCard = tv({
    slots: {
        root: "group/word flex min-w-0 items-center justify-between gap-2 bg-default",
        link: "group flex min-w-0 flex-1 items-center gap-3.5 rounded-sm",
        glyph: "grid min-h-13 w-15.5 shrink-0 place-items-center rounded-sm bg-jade-soft font-display text-2xl leading-[1.3] font-semibold text-jade-text",
        detail: "grid min-w-0 gap-0.5 wrap-anywhere",
    },
    variants: {
        compact: {
            true: {
                root: "py-2.5 not-first:border-t not-first:border-default",
                glyph: "group-first/word:bg-secondary group-first/word:text-paper-ink",
            },
            false: { root: "rounded-card border border-default px-4 py-3" },
        },
        long: {
            true: {
                link: "flex-col items-stretch gap-2",
                glyph: "w-full px-2 py-2 text-center",
            },
        },
    },
    defaultVariants: { compact: false },
});

const props = defineProps<{ word: Word; compact?: boolean }>();
defineEmits<{ open: [] }>();
const { state } = useLearning();
const styles = computed(() => wordCard({ compact: props.compact, long: props.word.text.length > 2 }));
</script>

<template>
    <div
        :class="styles.root()"
    >
        <NuxtLink
            :class="styles.link()"
            :to="`/library/${word.id}`"
            @click="$emit('open')"
        >
            <span
                :class="styles.glyph()"
                lang="zh-Hans"
            >{{ word.text }}</span>
            <span :class="styles.detail()">
                <strong
                    v-if="state.preferences.pinyin"
                    class="text-[17px] font-semibold group-hover:text-jade-text"
                >{{ word.pinyin }}</strong>
                <span class="text-caption text-muted">{{ word.meaning }}</span>
            </span>
        </NuxtLink>
        <LearningSpeak
            :text="word.text"
            class="shrink-0"
        />
    </div>
</template>
