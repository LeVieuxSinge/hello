<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";

const { state, preference, reset, temporary } = useLearning();
const { showGuide, dark, toggleTheme } = useStudio();
const { voices, available } = usePronunciation();
const confirm = shallowRef(false);
const settings = [
    { id: "pinyin", title: "Show pinyin", detail: "Pronunciation in examples" },
    { id: "translations", title: "Show English translations", detail: "Meanings in example sentences" },
    { id: "autoplay", title: "Play audio automatically", detail: "When a new exercise opens" },
] as const;
const speeds = [0.7, 0.85, 1, 1.15];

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
            hide-search
        />
        <div class="stack">
            <div class="settings-grid">
                <div class="stack">
                    <section class="card">
                        <h2>Appearance</h2>
                        <div class="appearance mt-4">
                            <UButton
                                v-for="mode in ['Light', 'Dark']"
                                :key="mode"
                                :icon="mode === 'Dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
                                :aria-pressed="(mode === 'Dark') === dark"
                                @click="(mode === 'Dark') !== dark && toggleTheme()"
                            >
                                {{ mode }}
                            </UButton>
                        </div>
                    </section>
                    <section class="card">
                        <h2>Reading & listening</h2>
                        <div class="preference-list">
                            <div
                                v-for="setting in settings"
                                :key="setting.id"
                                class="between"
                            >
                                <div>
                                    <p class="font-medium">
                                        {{ setting.title }}
                                    </p>
                                    <p class="small muted">
                                        {{ setting.detail }}
                                    </p>
                                </div>
                                <USwitch
                                    :model-value="state.preferences[setting.id]"
                                    :aria-label="setting.title"
                                    @update:model-value="preference(setting.id, $event)"
                                />
                            </div>
                            <label class="between">
                                <span>Voice</span>
                                <select
                                    :value="state.preferences.voice"
                                    :disabled="!available"
                                    @change="preference('voice', ($event.target as HTMLSelectElement).value)"
                                >
                                    <option value="">{{ available ? "Automatic" : "No Mandarin voice" }}</option>
                                    <option
                                        v-for="voice in voices"
                                        :key="voice.voiceURI"
                                        :value="voice.voiceURI"
                                    >{{ voice.name }}</option>
                                </select>
                            </label>
                            <label class="between">
                                <span>Playback speed</span>
                                <select
                                    :value="state.preferences.rate"
                                    @change="preference('rate', Number(($event.target as HTMLSelectElement).value))"
                                >
                                    <option
                                        v-for="speed in speeds"
                                        :key="speed"
                                        :value="speed"
                                    >{{ speed }}×</option>
                                </select>
                            </label>
                        </div>
                    </section>
                </div>
                <div class="stack">
                    <section class="section-note">
                        <h2>Preview</h2>
                        <LearningPhrase
                            class="mt-5"
                            :phrase="phrases.question"
                        />
                    </section>
                    <section class="card">
                        <h2>Local progress</h2>
                        <p class="muted mt-3">
                            {{ temporary ? "This visit uses temporary storage." : "Your lessons, saved words and review queue are stored in this browser." }}
                            Clearing site data erases your progress. On a new device, choose Skip seen content in Learn to pick up where you left off.
                        </p>
                        <UButton
                            class="text-action mt-4 -ml-2"
                            @click="confirm = true"
                        >
                            Reset progress
                        </UButton>
                    </section>
                </div>
            </div>
            <section class="section-note between flex-wrap">
                <div>
                    <h2>Get Started</h2><p class="muted mt-2">
                        Replay the four-step tour.
                    </p>
                </div>
                <UButton
                    class="text-action"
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
                    class="text-action"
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

<style scoped>
.settings-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; align-items: start; }
.appearance { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.appearance button {
    height: 44px;
    justify-content: center;
    border: 1px solid var(--line);
    border-radius: 12px;
    color: var(--muted);
    background: var(--surface);
}
.appearance button:hover { border-color: var(--control-border); }
.appearance button[aria-pressed="true"] {
    color: var(--jade-text);
    background: var(--jade-soft);
    border-color: var(--control-border);
    box-shadow: var(--control-shadow);
}
.preference-list > * { padding-block: 16px; border-bottom: 1px solid var(--line); }
.preference-list > :last-child { padding-bottom: 0; border: 0; }
.preference-list .small { margin-top: 4px; }
select { max-width: 56%; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--line); background: var(--surface); font-size: 14px; }
@media (max-width: 940px) { .settings-grid { grid-template-columns: minmax(0, 1fr); } }
</style>
