<script setup lang="ts">
import { language } from "#shared/data/mandarin";
import { tv } from "tailwind-variants";

const picker = tv({
    slots: {
        trigger: "relative grid h-16 w-full grid-cols-[60px_minmax(0,1fr)_16px] items-center rounded-card pe-4 text-start text-muted before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-default before:bg-default before:shadow-control before:transition-[inset,border-color,background-color] before:duration-320 before:ease-studio hover:before:border-control",
        text: "relative grid gap-0.5 overflow-hidden whitespace-nowrap transition-opacity delay-150",
        chevron: "relative size-4 transition duration-240 ease-studio",
    },
    variants: {
        compact: {
            true: {
                trigger: "grid-cols-[48px_minmax(0,1fr)_0px] pe-0 before:inset-y-2 max-desktop:size-12 max-desktop:grid-cols-[48px] max-desktop:before:inset-0",
                text: "opacity-0 delay-0 max-desktop:hidden",
                chevron: "w-0 opacity-0 max-desktop:hidden",
            },
        },
        open: { true: { trigger: "before:border-control before:bg-jade-soft", chevron: "rotate-180" } },
    },
});

const props = defineProps<{ compact?: boolean }>();
const open = shallowRef(false);
const styles = computed(() => picker({ compact: props.compact, open: open.value }));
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
                :class="styles.trigger()"
                :aria-label="`Learning language, ${language.name}`"
            >
                <NuxtImg
                    src="/flags/cn.svg"
                    width="30"
                    height="20"
                    alt=""
                    class="relative justify-self-center rounded"
                />
                <span :class="styles.text()">
                    <strong class="font-semibold text-default">{{ language.name }}</strong>
                    <span class="text-muted text-caption">{{ language.script }}</span>
                </span>
                <UIcon
                    name="i-lucide-chevron-down"
                    :class="styles.chevron()"
                />
            </button>
        </StudioRailHint>

        <template #content>
            <div class="grid w-[min(320px,calc(100vw-32px))] gap-4 p-5">
                <div class="flex items-center justify-between gap-2.5">
                    <h3>Learning language</h3>
                    <UButton
                        icon="i-lucide-x"
                        color="neutral"
                        variant="ghost"
                        aria-label="Close language picker"
                        @click="open = false"
                    />
                </div>
                <button
                    type="button"
                    class="grid h-16 w-full grid-cols-[60px_minmax(0,1fr)_20px] items-center rounded-card border border-default bg-jade-soft pe-4 text-start text-jade-text"
                    @click="open = false"
                >
                    <NuxtImg
                        src="/flags/cn.svg"
                        width="30"
                        height="20"
                        alt=""
                        class="justify-self-center rounded"
                    />
                    <span class="grid gap-0.5 whitespace-nowrap">
                        <strong class="font-semibold text-default">{{ language.name }}</strong>
                        <span class="text-muted text-caption">{{ language.script }}</span>
                    </span>
                    <UIcon
                        name="i-lucide-check"
                        class="size-5"
                    />
                </button>
                <p class="text-muted text-caption">
                    Each language has its own lessons, saved words and progress.
                </p>
            </div>
        </template>
    </UPopover>
</template>
