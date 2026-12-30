<script setup lang="ts">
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
    <UApp>
        <NuxtRouteAnnouncer />
        <a
            class="skip-link"
            href="#main"
        >Skip to content</a>
        <div class="studio">
            <StudioNavigation />
            <div
                ref="workspace"
                class="workspace"
            >
                <main
                    id="main"
                    tabindex="-1"
                >
                    <p
                        v-if="temporary"
                        role="alert"
                        class="feedback retry mb-4"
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

<style scoped>
.studio {
    display: flex;
    min-height: 100dvh;
    padding: 12px 12px 12px 0;
}
.workspace {
    flex: 1;
    min-width: 0;
    height: calc(100dvh - 24px);
    overflow: auto;
    scrollbar-width: thin;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 24px;
    box-shadow: var(--shadow);
}
main { max-width: 1204px; margin: 0 auto; padding: 28px 30px 32px; outline: none; }
.skip-link {
    position: fixed;
    top: 12px;
    left: 12px;
    z-index: 70;
    padding: 12px 16px;
    border-radius: 12px;
    background: var(--surface);
    transform: translateY(-180%);
}
.skip-link:focus { transform: none; }
@media (max-width: 1060px) {
    main { padding-inline: 22px; }
}
@media (max-width: 760px) {
    .studio { display: block; padding: 14px 8px calc(84px + env(safe-area-inset-bottom)); }
    .workspace { height: auto; border-radius: 22px; overflow: visible; }
    main { padding: 18px 11px 20px; }
}
</style>
