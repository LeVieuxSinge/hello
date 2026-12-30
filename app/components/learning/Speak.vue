<script setup lang="ts">
const props = defineProps<{ text: string; label?: string; speed?: number }>();
const { current, play, stop, available, activeSpeed } = usePronunciation();
const playing = computed(() => current.value === props.text && activeSpeed.value === props.speed);
const message = computed(() => playing.value ? "Stop audio" : (props.label ?? "Play pronunciation"));

function toggle() {
    if (playing.value) stop();
    else play(props.text, props.speed);
}

onBeforeUnmount(() => {
    if (playing.value) stop();
});
</script>

<template>
    <UButton
        :color="label ? 'primary' : 'neutral'"
        :variant="label ? 'solid' : 'ghost'"
        :square="!label"
        :label="label ? message : undefined"
        :icon="playing ? 'i-lucide-square' : 'i-lucide-volume-2'"
        :aria-label="label ? message : message + ' · ' + text"
        :title="available ? message : 'Mandarin audio unavailable on this device'"
        @click="toggle"
    />
</template>
