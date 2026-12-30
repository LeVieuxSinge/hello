<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";
import { readingSettings } from "#shared/data/studio";
import { useLocale } from "@nuxt/ui/composables/useLocale";

const { t } = useLocale();
const { icons } = useAppConfig().ui;
const { state, preference, reset, temporary } = useLearning();
const { showGuide, dark, toggleTheme } = useStudio();
const { voices, available } = usePronunciation();
const confirm = shallowRef(false);
const voiceOptions = computed(() => [
    { label: "Automatic", value: "" },
    ...voices.value.map(voice => ({ label: voice.name, value: voice.voiceURI })),
]);
const selectedVoice = computed(() => {
    if (!available.value) return undefined;
    return voiceOptions.value.find(option => option.value === state.value.preferences.voice) ?? voiceOptions.value[0];
});
const speeds = [0.7, 0.85, 1, 1.15].map(value => ({ label: `${value}×`, value }));

function resetData() {
    reset();
    if (dark.value) toggleTheme();
    confirm.value = false;
    navigateTo("/");
}
</script>

<template>
    <div>
        <StudioHeading
            title="Settings"
            subtitle="Mandarin · English instructions"
        />
        <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
            <div class="grid grid-cols-2 items-start gap-6 max-[941px]:grid-cols-1">
                <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
                    <section :class="panelStyle()">
                        <h2>Appearance</h2>
                        <div
                            class="mt-4 grid grid-cols-2 gap-3"
                            role="group"
                            aria-label="Appearance"
                        >
                            <UButton
                                v-for="mode in ['light', 'dark'] as const"
                                :key="mode"
                                color="neutral"
                                variant="outline"
                                :icon="icons[mode]"
                                :aria-pressed="(mode === 'dark') === dark"
                                @click="(mode === 'dark') !== dark && toggleTheme()"
                            >
                                {{ t(`colorMode.${mode}`) }}
                            </UButton>
                        </div>
                    </section>
                    <section :class="panelStyle()">
                        <h2>Reading & listening</h2>
                        <div class="divide-y divide-default *:py-4 [&>*:last-child]:pb-0">
                            <div
                                v-for="setting in readingSettings"
                                :key="setting.id"
                                class="flex items-center justify-between gap-2.5"
                            >
                                <div>
                                    <p class="font-medium">
                                        {{ setting.title }}
                                    </p>
                                    <p class="text-caption text-muted mt-1">
                                        {{ setting.detail }}
                                    </p>
                                </div>
                                <USwitch
                                    :model-value="state.preferences[setting.id]"
                                    :aria-label="setting.title"
                                    @update:model-value="preference(setting.id, $event)"
                                />
                            </div>
                            <div class="flex items-center justify-between gap-2.5">
                                <label for="voice">Voice</label>
                                <USelectMenu
                                    id="voice"
                                    class="w-56 max-w-[68%]"
                                    :items="voiceOptions"
                                    by="value"
                                    :model-value="selectedVoice"
                                    placeholder="No Mandarin voice"
                                    :search-input="{ placeholder: 'Find a voice' }"
                                    :disabled="!available"
                                    @update:model-value="preference('voice', $event.value)"
                                />
                            </div>
                            <div class="flex items-center justify-between gap-2.5">
                                <label for="speed">Playback speed</label>
                                <USelect
                                    id="speed"
                                    class="w-28"
                                    :items="speeds"
                                    :model-value="state.preferences.rate"
                                    @update:model-value="preference('rate', $event)"
                                />
                            </div>
                        </div>
                    </section>
                </div>
                <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
                    <section :class="panelStyle({ kind: 'note' })">
                        <h2>Preview</h2>
                        <LearningPhrase
                            class="mt-5"
                            :phrase="phrases.question"
                        />
                    </section>
                    <section :class="panelStyle()">
                        <h2>Local progress</h2>
                        <p class="text-muted mt-3">
                            {{ temporary ? "This visit uses temporary storage." : "Your lessons, saved words and review queue are stored in this browser." }}
                            Clearing site data erases your progress. On a new device, choose Skip seen content in Learn to pick up where you left off.
                        </p>
                        <UButton
                            variant="ghost"
                            size="sm"
                            class="mt-4 -ms-2"
                            @click="confirm = true"
                        >
                            Reset progress
                        </UButton>
                    </section>
                </div>
            </div>
            <section :class="panelStyle({ kind: 'note', class: 'flex items-center justify-between gap-2.5 flex-wrap' })">
                <div>
                    <h2>Get Started</h2>
                    <p class="text-muted mt-2">
                        Replay the four-step tour.
                    </p>
                </div>
                <UButton
                    variant="ghost"
                    size="sm"
                    trailing-icon="i-lucide-chevron-right"
                    @click="showGuide()"
                >
                    Open guide
                </UButton>
            </section>
        </div>
        <UModal
            v-model:open="confirm"
            title="Reset progress?"
            description="This clears your learning history, saved words, review queue and preferences in this browser."
        >
            <template #footer>
                <UButton
                    variant="ghost"
                    size="sm"
                    @click="confirm = false"
                >
                    Cancel
                </UButton>
                <UButton
                    color="error"
                    @click="resetData"
                >
                    Reset progress
                </UButton>
            </template>
        </UModal>
    </div>
</template>
