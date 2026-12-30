<script setup lang="ts">
const props = defineProps<{ title: string; subtitle?: string; hideSearch?: boolean; showGuide?: boolean }>();
useHead(() => ({ title: props.title }));
const { showGuide: launch } = useStudio();
const { state } = useLearning();
const finished = computed(() => state.value.guide.length === 4);
</script>

<template>
    <header class="heading">
        <div>
            <h1>{{ title }}</h1>
            <p
                v-if="subtitle"
                class="muted"
            >
                {{ subtitle }}
            </p>
        </div>
        <StudioActions
            class="desktop-actions"
            :hide-search="hideSearch"
        />
        <UButton
            v-if="showGuide"
            class="guide action-soft"
            @click="launch()"
        >
            Get Started{{ finished ? " ✓" : "" }}
        </UButton>
    </header>
</template>

<style scoped>
.heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
}
.heading p { margin-top: 4px; }
.guide { display: none; }
@media (min-width: 761px) and (max-width: 920px) {
    .heading { align-items: flex-start; flex-wrap: wrap; }
    .desktop-actions { margin-left: auto; }
}
@media (max-width: 760px) {
    .heading { position: relative; margin-bottom: 20px; }
    .desktop-actions { display: none; }
    .guide { display: flex; position: absolute; right: 0; bottom: 0; min-height: 35px; padding: 6px 12px; font-size: 13px; }
    .heading:has(.guide) p { padding-right: 112px; }
}
@media (max-width: 358px) {
    .heading:has(.guide) p { font-size: 13px; }
    .guide { padding-inline: 9px; }
}
</style>
