<script setup lang="ts">
import type { Phrase } from "#shared/types/learning";

defineProps<{ phrase: Phrase; showMeaning?: boolean; showReading?: boolean; silent?: boolean; hideAids?: boolean }>();
const { state } = useLearning();
</script>

<template>
    <div class="flex items-start justify-between gap-3.5">
        <div>
            <p
                lang="zh-Hans"
                class="font-hanzi font-medium leading-[1.4] whitespace-pre-line text-[26px] max-desktop:text-[23px]"
            >
                {{ phrase.text }}
            </p>
            <p
                v-if="showReading || (!hideAids && state.preferences.pinyin)"
                class="mt-2 font-medium"
            >
                {{ phrase.pinyin }}
            </p>
            <p
                v-if="showMeaning || (!hideAids && state.preferences.translations)"
                class="text-muted mt-1.5"
            >
                <LearningGloss :text="phrase.meaning" />
            </p>
        </div>
        <LearningSpeak
            v-if="!silent"
            :text="phrase.text"
            class="shrink-0"
        />
    </div>
</template>
