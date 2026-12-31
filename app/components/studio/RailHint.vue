<script setup lang="ts">
const props = defineProps<{ text: string; keys?: string[]; disabled?: boolean }>();
const { getKbdKey } = useKbd();
const label = computed(() => [props.text, ...(props.keys ?? []).map(getKbdKey)].join(" "));
</script>

<template>
    <UTooltip
        :disabled="disabled"
        :delay-duration="200"
        :content="{ side: 'right', sideOffset: 14, ariaLabel: label }"
        arrow
    >
        <slot />
        <template #content>
            <span>{{ text }}</span>
            <AppKbd
                v-if="keys"
                :keys="keys"
                variant="soft"
            />
        </template>
    </UTooltip>
</template>
