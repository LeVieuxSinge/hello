<script setup lang="ts">
import type { Phrase } from "#shared/types/learning";

defineProps<{ phrase: Phrase; showMeaning?: boolean; showReading?: boolean; silent?: boolean }>();
const { state } = useLearning();
</script>

<template>
    <div class="phrase">
        <div>
            <p
                lang="zh-Hans"
                class="hanzi"
            >
                {{ phrase.text }}
            </p>
            <p
                v-if="showReading || state.preferences.pinyin"
                class="reading"
            >
                {{ phrase.pinyin }}
            </p>
            <p
                v-if="showMeaning || state.preferences.translations"
                class="muted"
            >
                {{ phrase.meaning }}
            </p>
        </div>
        <LearningSpeak
            v-if="!silent"
            :text="phrase.text"
            class="listen"
        />
    </div>
</template>

<style scoped>
.phrase { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; }
.hanzi { font-size: 26px; }
.reading { margin-top: 8px; font-weight: 500; }
.muted { margin-top: 6px; }
.listen { background: var(--canvas); color: var(--jade-text); flex: none; }
@media (max-width: 760px) { .hanzi { font-size: 23px; } }
</style>
