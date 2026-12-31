<script setup lang="ts">
import { ScrollAreaRoot, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "reka-ui";
import { tv } from "tailwind-variants";

const props = defineProps<{ stickyHeader?: boolean }>();
const scrollArea = tv({
    slots: {
        viewport: "min-h-0 w-full flex-1 focus-visible:-outline-offset-2",
        track: "group flex w-3 touch-none py-2 select-none",
        thumb: "flex flex-1 justify-center after:w-1 after:rounded-full after:bg-muted-ink/30 after:transition-[width,background-color] group-hover:after:w-1.5 group-hover:after:bg-muted-ink/60",
    },
    variants: {
        stickyHeader: { true: { viewport: "scroll-pt-12", track: "pt-14" } },
    },
});
const styles = computed(() => scrollArea({ stickyHeader: props.stickyHeader }));
const area = useTemplateRef("area");
defineExpose({ scrollTop: () => area.value?.scrollTop() });
</script>

<template>
    <ScrollAreaRoot
        ref="area"
        :type="stickyHeader ? 'auto' : 'glimpse'"
        :scroll-hide-delay="900"
        class="flex flex-col overflow-hidden"
    >
        <ScrollAreaViewport
            as-child
            :class="styles.viewport()"
        >
            <slot />
        </ScrollAreaViewport>
        <ScrollAreaScrollbar :class="styles.track()">
            <ScrollAreaThumb :class="styles.thumb()" />
        </ScrollAreaScrollbar>
    </ScrollAreaRoot>
</template>
