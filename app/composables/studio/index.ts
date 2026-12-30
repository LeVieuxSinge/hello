export function useStudio() {
    const guideStep = useState<number | null>("guide-step", () => null);
    const searchOpen = useState("search-open", () => false);
    const colorMode = useColorMode();
    const dark = computed(() => colorMode.value === "dark");

    function toggleTheme() {
        colorMode.preference = dark.value ? "light" : "dark";
    }

    function showGuide(index = 0) {
        guideStep.value = index;
    }

    return { guideStep, showGuide, searchOpen, dark, toggleTheme };
}
