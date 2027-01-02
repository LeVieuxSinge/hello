<script setup lang="ts">
import type { Gloss } from "#shared/data/mandarin/glossary";

const props = defineProps<{ value: string; gloss: Gloss }>();
const id = useId();
const active = useState<string | null>("active-gloss", () => null);
const open = computed({
    get: () => active.value === id,
    set(value: boolean) {
        if (value) active.value = id;
        else if (active.value === id) active.value = null;
    },
});
onBeforeUnmount(() => {
    open.value = false;
});
const hanzi = computed(() => /[\p{Script=Han}。？，！、]/u.test(props.value));
</script>

<template>
    <UPopover
        v-model:open="open"
        mode="hover"
        enable-touch
        :open-delay="100"
        :close-delay="120"
        :content="{ side: 'top', sideOffset: 7, collisionPadding: 12 }"
        :ui="{ content: 'max-w-65 rounded-md bg-tooltip p-3.5 text-sm text-tooltip-ink ring-0' }"
    >
        <button
            type="button"
            class="inline cursor-help rounded-xs text-jade-text underline decoration-dotted decoration-2 underline-offset-4 hover:decoration-solid focus-visible:outline-2 focus-visible:outline-offset-2"
            :lang="hanzi ? 'zh-Hans' : 'zh-Latn-pinyin'"
            :aria-label="value + ' · ' + gloss.pinyin + ' · ' + gloss.meaning"
            :aria-expanded="open"
            @keydown.esc.stop="open = false"
        >
            {{ value }}
        </button>
        <template #content>
            <div
                role="tooltip"
                class="grid gap-1.5"
            >
                <div class="flex flex-wrap items-baseline gap-x-2">
                    <strong
                        lang="zh-Hans"
                        class="font-hanzi text-xl"
                    >{{ gloss.text }}</strong>
                    <span lang="zh-Latn-pinyin">{{ gloss.pinyin }}</span>
                </div>
                <p class="font-semibold">
                    {{ gloss.meaning }}
                </p>
                <p
                    v-if="gloss.detail"
                    class="text-xs leading-relaxed"
                >
                    {{ gloss.detail }}
                </p>
            </div>
        </template>
    </UPopover>
</template>
