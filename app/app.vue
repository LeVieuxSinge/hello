<script setup lang="ts">
import { en } from "@nuxt/ui/locale";

const { state, temporary } = provideLearning();
providePronunciation(state);
const route = useRoute();
const scrollArea = useTemplateRef<HTMLElement>("workspace");
const reducedMotion = usePreferredReducedMotion();

watch(() => route.path, () => {
    scrollArea.value?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
}, { flush: "post" });
</script>

<template>
    <UApp :locale="en">
        <NuxtRouteAnnouncer />
        <div class="flex min-h-dvh py-3 pe-3 max-desktop:block max-desktop:px-2 max-desktop:pt-3.5 max-desktop:pb-[calc(84px+env(safe-area-inset-bottom))]">
            <StudioNavigation />
            <div
                ref="workspace"
                class="scrollbar-thin h-[calc(100dvh-24px)] min-w-0 flex-1 overflow-auto rounded-lg border border-default bg-panel shadow-panel max-desktop:h-auto max-desktop:overflow-visible max-desktop:rounded-[22px]"
            >
                <main
                    id="main"
                    class="mx-auto max-w-[1204px] px-7.5 pt-7 pb-8 outline-none max-[1061px]:px-5.5 max-desktop:px-2.75 max-desktop:pt-4.5 max-desktop:pb-5"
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
        </div>
        <StudioGuide />
        <StudioSearch />
    </UApp>
</template>
