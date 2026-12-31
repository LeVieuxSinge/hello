<script setup lang="ts">
import type { KbdProps } from "@nuxt/ui";

defineProps<{ keys: readonly string[]; variant?: KbdProps["variant"] }>();
</script>

<template>
    <span class="inline-flex shrink-0 items-center gap-1">
        <UKbd
            v-for="key in keys"
            :key="key"
            :value="key"
            :variant="variant"
        />
    </span>
</template>
