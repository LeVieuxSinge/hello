<script setup lang="ts">
import { guide } from "#shared/data/studio";
import { tv } from "tailwind-variants";

const props = defineProps<{ collapsed: boolean }>();
const { state, ready } = useLearning();
const { showGuide } = useStudio();
const count = computed(() => state.value.guide.length);
const finished = computed(() => count.value === guide.length);
const title = computed(() => finished.value ? "Get Started ✓" : `Get Started · ${count.value} / ${guide.length}`);
const tallScreen = useMediaQuery("(min-height: 756px)");
const expanded = shallowRef<boolean>();
const checklistOpen = computed(() => !props.collapsed && (expanded.value ?? (ready.value && !finished.value && tallScreen.value)));
watch(finished, (complete) => {
    expanded.value = complete ? false : undefined;
});

const label = tv({
    base: "whitespace-nowrap transition-opacity delay-150",
    variants: { collapsed: { true: "opacity-0 delay-0" } },
});

function toggle(open: boolean) {
    if (props.collapsed) showGuide();
    else expanded.value = open;
}
</script>

<template>
    <UCollapsible
        :open="checklistOpen"
        class="overflow-hidden rounded-[13px] border border-default bg-default shadow-control"
        @update:open="toggle"
    >
        <template #default="{ open }">
            <StudioRailHint
                :text="title"
                :disabled="!collapsed"
            >
                <button
                    type="button"
                    class="flex h-11.5 w-full items-center gap-2.5 overflow-hidden px-3.25 text-start text-sm font-semibold hover:bg-jade-soft hover:text-jade-text focus-visible:-outline-offset-3"
                    :aria-label="title"
                    :aria-haspopup="collapsed ? 'dialog' : undefined"
                >
                    <UIcon
                        v-if="finished"
                        name="i-lucide-circle-check"
                        class="size-5 shrink-0 text-jade-text"
                    />
                    <span
                        v-else
                        class="grid size-5 shrink-0 place-items-center rounded-full bg-[conic-gradient(var(--ui-primary)_var(--amount),var(--color-track)_0)] after:size-4 after:rounded-full after:bg-default"
                        :style="{ '--amount': count / guide.length * 100 + '%' }"
                    />
                    <span :class="label({ collapsed })">Get Started{{ finished ? " ✓" : "" }}</span>
                    <span
                        v-if="!finished"
                        :class="label({ collapsed, class: 'ms-auto text-[13px] text-muted' })"
                    >{{ count }} / {{ guide.length }}</span>
                    <UIcon
                        name="i-lucide-chevron-down"
                        class="size-4 shrink-0 text-muted transition-transform"
                        :class="{ 'ms-auto': finished, 'rotate-180': !open, 'opacity-0': collapsed }"
                    />
                </button>
            </StudioRailHint>
        </template>
        <template #content>
            <div
                class="border-t border-default py-1.5"
                :inert="collapsed"
            >
                <button
                    v-for="(item, index) in guide"
                    :key="item.id"
                    class="flex h-10 w-full items-center gap-3 px-3.5 text-start text-sm font-medium whitespace-nowrap hover:bg-jade-soft hover:text-jade-text focus-visible:-outline-offset-3 [@media(max-height:820px)]:h-8.5"
                    type="button"
                    @click="showGuide(index)"
                >
                    <UIcon
                        v-if="state.guide.includes(item.id)"
                        name="i-lucide-check"
                        class="size-4 shrink-0 rounded-full bg-primary p-0.5 text-on-jade"
                    />
                    <span
                        v-else
                        class="size-4 shrink-0 rounded-full border-2 border-track"
                    />
                    {{ item.title }}
                </button>
            </div>
        </template>
    </UCollapsible>
</template>
