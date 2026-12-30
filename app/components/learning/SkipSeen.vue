<script setup lang="ts">
import { activities } from "#shared/data/mandarin";
import { lessonPath } from "#shared/data/routes";
import { activityStatus, skipTo } from "#shared/utils/learning";

const { state, update } = useLearning();
const open = shallowRef(false);
const selected = shallowRef("");
const next = computed(() => activities.findIndex(item => item.id === selected.value));
const skipped = computed(() => activities.slice(0, Math.max(0, next.value))
    .filter(item => !state.value.lesson.completed.includes(item.id) && !state.value.lesson.previous.includes(item.id)));

function select() {
    const id = selected.value;
    if (!id) return;
    update(record => skipTo(record, id));
    open.value = false;
    navigateTo({ path: lessonPath, query: { activity: id } });
}
</script>

<template>
    <UModal
        v-model:open="open"
        title="Skip seen content"
        :ui="{ content: 'modal-content max-w-lg' }"
        @update:open="selected = ''"
    >
        <UButton
            class="text-action"
            variant="ghost"
            icon="i-lucide-skip-forward"
        >
            Skip seen content
        </UButton>
        <template #body>
            <p class="muted">
                Choose where to start. Earlier activities you haven’t completed here will be marked as previously studied.
            </p>
            <div
                class="choices"
                role="radiogroup"
                aria-label="Starting activity"
            >
                <label
                    v-for="(item, i) in activities"
                    :key="item.id"
                    class="choice"
                    :class="{ chosen: selected === item.id }"
                >
                    <input
                        v-model="selected"
                        type="radio"
                        name="starting-activity"
                        :value="item.id"
                    >
                    <span class="font-medium">{{ i + 1 }}. {{ item.title }}</span>
                    <span class="muted small">{{ activityStatus(state, item.id) }}</span>
                </label>
            </div>
            <p
                v-if="selected"
                class="small muted mb-4"
                role="status"
            >
                {{ skipped.length ? `Mark as previously studied: ${skipped.map(item => item.title).join(", ")}. You can revisit them anytime.` : "Keep the current progress and open this activity." }}
            </p>
            <div class="between">
                <UButton
                    class="text-action"
                    @click="open = false"
                >
                    Cancel
                </UButton>
                <UButton
                    class="action"
                    :disabled="!selected"
                    @click="select"
                >
                    {{ selected ? `Start at activity ${next + 1}` : "Choose an activity" }}
                </UButton>
            </div>
        </template>
    </UModal>
</template>

<style scoped>
.choices { display: grid; gap: 8px; margin-block: 18px; }
.choice {
    display: grid;
    grid-template-columns: 18px 1fr auto;
    align-items: center;
    gap: 10px;
    padding: 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    cursor: pointer;
}
.choice.chosen { background: var(--jade-soft); border-color: var(--jade); }
.choice input { accent-color: var(--jade); width: 16px; height: 16px; }
@media (max-width: 500px) {
    .choice { grid-template-columns: 18px 1fr; gap: 2px 12px; }
    .choice .small { grid-column: 2; }
}
</style>
