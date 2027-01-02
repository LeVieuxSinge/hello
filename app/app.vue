<script setup lang="ts">
import { en } from "@nuxt/ui/locale";

const { state, temporary, saving } = provideLearning();
providePronunciation(state);
const route = useRoute();
const scrollArea = useTemplateRef("workspace");
const reducedMotion = usePreferredReducedMotion();

watch(() => route.path, () => {
    scrollArea.value?.scrollTop();
}, { flush: "post" });
</script>

<template>
    <UApp :locale="en">
        <NuxtRouteAnnouncer />
        <div class="flex h-dvh py-3 pe-3 max-desktop:pb-[calc(72px+env(safe-area-inset-bottom))] max-desktop:pt-0 max-desktop:pe-0">
            <StudioNavigation />
            <AppScrollArea
                ref="workspace"
                class="min-w-0 flex-1 desktop:rounded-lg desktop:border desktop:border-default desktop:bg-panel desktop:shadow-panel"
            >
                <div class="max-desktop:px-2 max-desktop:pt-3.5 max-desktop:pb-3">
                    <StudioMobileHeader />
                    <main
                        id="main"
                        :aria-busy="saving"
                        class="mx-auto max-w-[1204px] px-7.5 pt-7 pb-8 outline-none max-[1061px]:px-5.5 max-desktop:rounded-[22px] max-desktop:border max-desktop:border-default max-desktop:bg-panel max-desktop:px-2.75 max-desktop:pt-4.5 max-desktop:pb-5 max-desktop:shadow-panel"
                        tabindex="-1"
                    >
                        <p
                            v-if="temporary"
                            role="alert"
                            :class="feedbackStyle({ tone: 'clay', class: 'mb-4' })"
                        >
                            This browser can’t save your progress. You can still study during this visit.
                        </p>
                        <NuxtPage :transition="reducedMotion === 'reduce' ? false : { name: 'page', mode: 'out-in' }" />
                    </main>
                </div>
            </AppScrollArea>
        </div>
        <StudioGuide />
        <StudioSearch />
    </UApp>
</template>
