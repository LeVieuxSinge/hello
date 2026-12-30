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
        :ui="{ content: 'modal-content max-w-[350px]', header: 'px-5 py-3', body: 'p-5' }"
    >
        <template #body>
            <div
                class="steps"
                aria-hidden="true"
            >
                <span
                    v-for="(_, i) in guide"
                    :key="i"
                    :class="{ active: i <= (guideStep ?? 0) }"
                />
            </div>
            <div
                :key="step.id"
                class="guide-step"
            >
                <div
                    class="example"
                    :class="'tone-' + step.color"
                >
                    <span class="tile-icon"><UIcon :name="step.icon" /></span>
                    <div>
                        <h2 :class="{ hanzi: step.id === 'listen' || step.id === 'save' }">
                            {{ step.example }}
                        </h2>
                        <p class="small">
                            {{ step.caption }}
                        </p>
                    </div>
                </div>
                <h2>{{ step.title }}</h2>
                <p class="muted">
                    {{ step.description }}
                </p>
            </div>
            <div class="between mt-6">
                <UButton
                    v-if="guideStep"
                    class="text-action"
                    icon="i-lucide-arrow-left"
                    @click="guideStep--"
                >
                    Back
                </UButton>
                <UButton
                    class="action ml-auto min-w-32"
                    trailing-icon="i-lucide-chevron-right"
                    @click="advance"
                >
                    {{ last ? "Done" : "Next" }}
                </UButton>
            </div>
        </template>
    </UModal>
</template>

<style scoped>
.steps { display: flex; gap: 6px; margin-bottom: 20px; }
.steps span { background: var(--track); flex: 1; height: 5px; border-radius: 99px; transition: background var(--fast); }
.steps .active { background: var(--jade); }
.example { display: flex; align-items: center; gap: 16px; padding: 20px; margin-bottom: 22px; border-radius: 16px; }
.example .tile-icon { background: var(--surface); color: var(--jade-text); flex-shrink: 0; width: 44px; height: 44px; }
.example .small, .guide-step > p { margin-top: 8px; }
.guide-step > p { min-height: 88px; }
.guide-step { animation: reveal var(--normal) var(--ease); }
@keyframes reveal {
    from { opacity: 0; transform: translateY(5px); }
}
</style>
