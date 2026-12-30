import { language } from "#shared/data/mandarin";

function createPronunciation(state: ReturnType<typeof useLearning>["state"]) {
    const voices = shallowRef<SpeechSynthesisVoice[]>([]);
    const current = shallowRef("");
    const rate = shallowRef(1);
    const activeSpeed = shallowRef<number>();
    const voice = computed(() => voices.value.find(item => item.voiceURI === state.value.preferences.voice)
        ?? voices.value.find(item => /^zh[-_](cn|hans)/i.test(item.lang)) ?? voices.value[0]!);
    const speech = useSpeechSynthesis(current, {
        lang: language.locale,
        rate,
    });
    const available = computed(() => speech.isSupported.value && !!voice.value);
    const { add } = useToast();

    function loadVoices() {
        const list = window.speechSynthesis?.getVoices() ?? [];
        voices.value = list.filter(item => /^(zh|cmn)([-_]|$)/i.test(item.lang)
            && !/cantonese|hong kong|zh[-_]hk|yue/i.test(item.name + " " + item.lang));
    }

    onMounted(() => {
        loadVoices();
        if (window.speechSynthesis) useEventListener(window.speechSynthesis, "voiceschanged", loadVoices);
    });

    function stop() {
        if (speech.isSupported.value && current.value) speech.stop();
        current.value = "";
    }

    function play(text: string, speed?: number) {
        if (!available.value) {
            add({ title: "No Mandarin voice found", description: "You can use the reading and English meaning to continue." });
            return;
        }
        stop();
        activeSpeed.value = speed;
        rate.value = speed ?? state.value.preferences.rate;
        current.value = text;
        speech.utterance.value.voice = voice.value;
        speech.utterance.value.lang = voice.value.lang;
        speech.speak();
    }

    watch(speech.status, (status) => {
        if (status === "end") current.value = "";
    });
    watch(speech.error, (event) => {
        if (!event || event.error === "canceled" || event.error === "interrupted") return;
        stop();
        add({ title: "Audio unavailable", description: "Try a different voice in Settings or continue by reading." });
    });
    const route = useRoute();
    watch(() => route.fullPath, stop);
    onBeforeUnmount(stop);

    return { available, voices, current, activeSpeed, play, stop };
}

const soundKey: InjectionKey<ReturnType<typeof createPronunciation>> = Symbol("pronunciation");

export function providePronunciation(state: ReturnType<typeof useLearning>["state"]) {
    provide(soundKey, createPronunciation(state));
}

export function usePronunciation() {
    const sound = inject(soundKey);
    if (!sound) throw new Error("Pronunciation requires the Hello app shell.");
    return sound;
}
