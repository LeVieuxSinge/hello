<script setup lang="ts">
import { guide } from "#shared/data/studio";

const { guideStep } = useStudio();
const { state, update } = useLearning();
const step = computed(() => guide[guideStep.value ?? 0]!);
const last = computed(() => guideStep.value === guide.length - 1);
const open = computed({
    get: () => guideStep.value !== null,
    set: (value) => { if (!value) guideStep.value = null; },
});

function advance() {
    const id = step.value.id;
    if (!state.value.guide.includes(id)) {
        update((record) => {
            if (!record.guide.includes(id)) record.guide.push(id);
        });
    }
    if (last.value) open.value = false;
    else guideStep.value = (guideStep.value ?? 0) + 1;
}
</script>

<template>
    <UModal
        v-model:open="open"
        :title="`Get Started · ${(guideStep ?? 0) + 1} of ${guide.length}`"
        :ui="{ content: 'max-w-[350px]', header: 'px-5 py-3 sm:px-5', body: 'flex min-h-0 flex-col overflow-hidden p-0 sm:p-0' }"
    >
        <template #body>
            <AppScrollArea class="min-h-0 flex-1">
                <div class="p-5">
                    <div
                        class="mb-5 flex gap-1.5"
                        aria-hidden="true"
                    >
                        <span
                            v-for="(_, i) in guide"
                            :key="i"
                            class="h-1.25 flex-1 rounded-full transition-colors"
                            :class="i <= (guideStep ?? 0) ? 'bg-primary' : 'bg-track'"
                        />
                    </div>
                    <div
                        :key="step.id"
                        class="animate-reveal"
                    >
                        <div
                            class="mb-5.5 flex items-center gap-4 rounded-card p-5"
                            :class="toneStyle({ tone: step.color })"
                        >
                            <span class="grid size-11 shrink-0 place-items-center rounded-[11px] bg-default text-xl text-jade-text"><UIcon :name="step.icon" /></span>
                            <div>
                                <h2
                                    :class="{ 'font-hanzi': step.id === 'listen' || step.id === 'save' }"
                                    :lang="step.id === 'listen' || step.id === 'save' ? 'zh-Hans' : undefined"
                                >
                                    {{ step.example }}
                                </h2>
                                <p class="text-caption mt-2">
                                    {{ step.caption }}
                                </p>
                            </div>
                        </div>
                        <h2>{{ step.title }}</h2>
                        <p class="text-muted mt-2 min-h-22">
                            {{ step.description }}
                        </p>
                    </div>
                    <div class="flex items-center justify-between gap-2.5 mt-6">
                        <UButton
                            v-if="guideStep"
                            variant="ghost"
                            size="sm"
                            icon="i-lucide-arrow-left"
                            @click="guideStep--"
                        >
                            Back
                        </UButton>
                        <UButton
                            class="ms-auto min-w-32"
                            trailing-icon="i-lucide-chevron-right"
                            @click="advance"
                        >
                            {{ last ? "Done" : "Next" }}
                        </UButton>
                    </div>
                </div>
            </AppScrollArea>
        </template>
    </UModal>
</template>
