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
        @update:open="selected = ''"
    >
        <UButton
            variant="ghost"
            size="sm"
            icon="i-lucide-skip-forward"
        >
            Skip seen content
        </UButton>
        <template #body>
            <p class="text-muted">
                Choose where to start. Earlier activities you haven’t completed here will be marked as previously studied.
            </p>
            <div
                class="my-4.5 grid gap-2"
                role="radiogroup"
                aria-label="Starting activity"
            >
                <label
                    v-for="(item, i) in activities"
                    :key="item.id"
                    class="grid cursor-pointer grid-cols-[18px_1fr_auto] items-center gap-2.5 rounded-sm border border-default p-3 has-checked:border-primary has-checked:bg-jade-soft max-[501px]:grid-cols-[18px_1fr] max-[501px]:gap-x-3 max-[501px]:gap-y-0.5"
                >
                    <input
                        v-model="selected"
                        type="radio"
                        class="size-4 accent-primary"
                        name="starting-activity"
                        :value="item.id"
                    >
                    <span class="font-medium">{{ i + 1 }}. {{ item.title }}</span>
                    <span class="text-muted text-caption max-[501px]:col-start-2">{{ activityStatus(state, item.id) }}</span>
                </label>
            </div>
            <p
                v-if="selected"
                class="text-caption text-muted mb-4"
                role="status"
            >
                {{ skipped.length ? `Mark as previously studied: ${skipped.map(item => item.title).join(", ")}. You can revisit them anytime.` : "Keep the current progress and open this activity." }}
            </p>
            <div class="flex items-center justify-between gap-2.5">
                <UButton
                    variant="ghost"
                    size="sm"
                    @click="open = false"
                >
                    Cancel
                </UButton>
                <UButton
                    :disabled="!selected"
                    @click="select"
                >
                    {{ selected ? `Start at activity ${next + 1}` : "Choose an activity" }}
                </UButton>
            </div>
        </template>
    </UModal>
</template>
