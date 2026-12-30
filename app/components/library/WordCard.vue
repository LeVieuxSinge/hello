<script setup lang="ts">
import type { Word } from "#shared/types/learning";

defineProps<{ word: Word; compact?: boolean }>();
defineEmits<{ open: [] }>();
const { state } = useLearning();
</script>

<template>
    <div
        class="word"
        :class="{ compact }"
    >
        <NuxtLink
            class="word-link"
            :to="`/library/${word.id}`"
            @click="$emit('open')"
        >
            <span
                class="display-hanzi glyph"
                lang="zh-Hans"
            >{{ word.text }}</span>
            <span class="definition">
                <strong v-if="state.preferences.pinyin">{{ word.pinyin }}</strong>
                <span class="small muted">{{ word.meaning }}</span>
            </span>
        </NuxtLink>
        <LearningSpeak
            :text="word.text"
            class="sound"
        />
    </div>
</template>

<style scoped>
.word {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 16px;
    min-width: 0;
}
.word-link { display: flex; align-items: center; flex: 1; gap: 14px; border-radius: 12px; min-width: 0; }
.glyph { display: grid; place-items: center; width: 62px; height: 52px; flex: none; border-radius: 12px; background: var(--jade-soft); color: var(--jade-text); font-size: 24px; }
.definition { display: grid; gap: 2px; }
.definition strong { font-size: 17px; font-weight: 600; }
.word-link:hover strong { color: var(--jade-text); }
.sound { background: var(--canvas); color: var(--jade-text); flex: none; }
.compact { padding: 10px 0; border: 0; border-radius: 0; }
.compact + .compact { border-top: 1px solid var(--line); }
.compact .glyph { height: 52px; }
.compact:first-child .glyph { background: var(--paper); color: var(--paper-ink); }
</style>
