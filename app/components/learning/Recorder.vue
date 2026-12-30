<script setup lang="ts">
const { stop: stopSpeech } = usePronunciation();
const mic = useUserMedia({ constraints: { audio: true, video: false }, autoSwitch: false });
const recording = shallowRef(false);
const requesting = shallowRef(false);
const clip = shallowRef("");
const error = shallowRef("");
const player = useTemplateRef<HTMLAudioElement>("player");
let recorder: MediaRecorder | undefined;
let disposed = false;
const limit = useTimeoutFn(stopRecording, 20000, { immediate: false });

function releaseClip() {
    player.value?.pause();
    if (clip.value) URL.revokeObjectURL(clip.value);
    clip.value = "";
}

function stopRecording() {
    limit.stop();
    if (recorder?.state === "recording") recorder.stop();
    mic.stop();
    recording.value = false;
}

async function record() {
    if (requesting.value || recording.value) return;
    error.value = "";
    stopSpeech();
    if (!mic.isSupported.value || typeof MediaRecorder === "undefined") {
        error.value = "Recording isn’t available here. You can repeat aloud or continue.";
        return;
    }
    requesting.value = true;
    try {
        const stream = await mic.start();
        if (disposed || !stream) {
            mic.stop();
            if (!disposed) error.value = "Microphone unavailable. You can repeat aloud or continue.";
            return;
        }
        releaseClip();
        const capture = new MediaRecorder(stream);
        recorder = capture;
        const pieces: Blob[] = [];
        capture.ondataavailable = (event) => {
            if (event.data.size) pieces.push(event.data);
        };
        capture.onstop = () => {
            if (disposed || capture !== recorder) return;
            stopRecording();
            if (pieces.length) clip.value = URL.createObjectURL(new Blob(pieces, { type: capture.mimeType }));
            else error.value = "No sound was recorded. Try again or continue.";
        };
        capture.onerror = () => {
            recorder = undefined;
            stopRecording();
            error.value = "Recording stopped. You can try again or continue.";
        };
        capture.start();
        recording.value = true;
        limit.start();
    }
    catch {
        mic.stop();
        error.value = "Microphone unavailable. You can repeat aloud or continue.";
    }
    finally {
        requesting.value = false;
    }
}

onBeforeUnmount(() => {
    disposed = true;
    stopRecording();
    releaseClip();
});
</script>

<template>
    <section :class="panelStyle({ kind: 'note' })">
        <h2>Compare your voice</h2>
        <p class="text-muted mt-3">
            Record yourself, then listen to your recording and the example.
        </p>
        <div class="flex flex-wrap items-center gap-3 mt-5">
            <UButton
                v-if="recording"
                icon="i-lucide-square"
                @click="stopRecording"
            >
                Stop recording
            </UButton>
            <UButton
                v-else
                icon="i-lucide-mic"
                :loading="requesting"
                @click="record"
            >
                {{ clip ? "Record again" : "Record" }}
            </UButton>
            <span
                v-if="recording"
                role="status"
                class="text-caption"
            >Recording · up to 20 seconds</span>
        </div>
        <template v-if="clip">
            <audio
                ref="player"
                class="w-full mt-4"
                controls
                :src="clip"
                aria-label="Your recording"
                @play="stopSpeech"
            />
            <UButton
                variant="ghost"
                size="sm"
                class="mt-2"
                @click="releaseClip"
            >
                Discard recording
            </UButton>
        </template>
        <p
            v-if="error"
            class="mt-3 text-caption"
            role="status"
        >
            {{ error }}
        </p>
        <p class="text-caption text-muted mt-5">
            Optional · Your recording stays on this device until you leave.
        </p>
    </section>
</template>
