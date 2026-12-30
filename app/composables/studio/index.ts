export function useStudio() {
    const guideStep = useState<number | null>("guide-step", () => null);
    const searchOpen = useState("search-open", () => false);
    const colorMode = useColorMode();
    const dark = computed(() => colorMode.value === "dark");

    function toggleTheme() {
        const next = dark.value ? "light" : "dark";
        function change() {
            colorMode.preference = next;
        }

        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            change();
            return;
        }
        document.startViewTransition(change);
    }

    function showGuide(index = 0) {
        guideStep.value = index;
    }

    return { guideStep, showGuide, searchOpen, dark, toggleTheme };
}
