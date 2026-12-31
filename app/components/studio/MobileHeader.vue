<script setup lang="ts">
const { searchOpen } = useStudio();
</script>

<template>
    <header class="flex items-center justify-between px-3 pb-3.5 max-[359px]:px-1 desktop:hidden">
        <StudioBrand />
        <div class="flex shrink-0 items-center gap-2">
            <StudioLanguage compact />
            <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-search"
                aria-label="Search"
                aria-haspopup="dialog"
                @click="searchOpen = true"
            />
            <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-settings"
                aria-label="Settings"
                to="/settings"
            />
        </div>
    </header>
</template>
