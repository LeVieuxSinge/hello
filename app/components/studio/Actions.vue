<script setup lang="ts">
import { useLocale } from "@nuxt/ui/composables/useLocale";

defineProps<{ mobile?: boolean }>();
const { searchOpen, toggleTheme, dark } = useStudio();
const { t } = useLocale();
const { icons } = useAppConfig().ui;
</script>

<template>
    <div class="flex shrink-0 items-center gap-2 max-[359px]:gap-1">
        <StudioLanguage
            v-if="mobile"
            compact
        />
        <UButton
            v-if="mobile"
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
            :icon="dark ? icons.dark : icons.light"
            :aria-label="t(dark ? 'colorMode.switchToLight' : 'colorMode.switchToDark')"
            @click="toggleTheme"
        />
        <UButton
            v-if="mobile"
            color="neutral"
            variant="ghost"
            icon="i-lucide-settings"
            aria-label="Settings"
            to="/settings"
        />
    </div>
</template>
