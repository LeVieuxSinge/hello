<script setup lang="ts">
defineProps<{ mobile?: boolean; hideSearch?: boolean }>();
const { searchOpen, toggleTheme, dark } = useStudio();
</script>

<template>
    <div class="actions">
        <StudioLanguage
            v-if="mobile"
            compact
        />
        <UButton
            v-if="!hideSearch"
            class="search"
            icon="i-lucide-search"
            aria-label="Search words or pinyin"
            @click="searchOpen = true"
        >
            <span v-if="!mobile">Search words or pinyin</span>
        </UButton>
        <UButton
            class="icon-action"
            :icon="dark ? 'i-lucide-moon' : 'i-lucide-sun'"
            :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleTheme"
        />
        <UButton
            v-if="mobile"
            class="icon-action"
            icon="i-lucide-settings"
            aria-label="Settings"
            to="/settings"
        />
    </div>
</template>

<style scoped>
.actions { gap: 8px; flex-wrap: nowrap; }
.search {
    height: 44px;
    min-width: 238px;
    padding: 0 14px;
    border: 1px solid var(--line);
    background: var(--surface);
    color: var(--muted);
    font-size: 13px;
    font-weight: 400;
    border-radius: 13px;
}
.search:hover { background: var(--jade-soft); }
@media (max-width: 760px) {
    .search { height: 40px; width: 40px; min-width: 0; padding: 0; justify-content: center; border: 0; }
}
@media (max-width: 358px) {
    .actions { gap: 4px; }
}
</style>
