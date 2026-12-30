import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
    ignores: [".agents/**", ".codex/**", ".cache/**", ".data/**", ".output/**", "assets/**", "test-results/**", "playwright-report/**"],
});
