<script setup lang="ts">
import { activities, lesson } from "#shared/data/mandarin";
import { lessonUrl } from "#shared/data/routes";
import { activityStatus, skipActivities } from "#shared/utils/learning";

const props = defineProps<{ lessonId?: string; steps?: { id: string; title: string }[] }>();
const emit = defineEmits<{ selected: [id: string] }>();
const lessonId = computed(() => props.lessonId ?? lesson.id);
const steps = computed(() => props.steps ?? activities);
const { state, update } = useLearning();
const open = shallowRef(false);
const selected = shallowRef("");
const next = computed(() => steps.value.findIndex(item => item.id === selected.value));
const skipped = computed(() => steps.value.slice(0, Math.max(0, next.value))
    .filter(item => activityStatus(state.value, item.id, lessonId.value) === "Ready"));

function select() {
    const id = selected.value;
    if (!id) return;
    const target = lessonId.value;
    const ids = steps.value.map(item => item.id);
    update(record => skipActivities(record, target, ids, id));
    open.value = false;
    emit("selected", id);
    navigateTo({ path: lessonUrl(target), query: { activity: id } });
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
                    v-for="(item, i) in steps"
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
                    <span class="text-muted text-caption max-[501px]:col-start-2">{{ activityStatus(state, item.id, lessonId) }}</span>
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
