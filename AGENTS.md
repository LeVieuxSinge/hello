# Hello

Start with [docs/README.md](docs/README.md) and read the sections relevant to the task. Use the current code and tests to verify behavior. Follow the latest user decisions when plans differ.

For UI work, follow the [styling and integration guide](docs/implementation.md#styling-and-integrations). Use Nuxt UI props and the shared theme for library components. Prefer Tailwind Variants for reusable states and slots. Use Tailwind utilities directly for unique or invariant elements. Keep shared tokens, base styles and motion in [main.css](app/assets/css/main.css).

Give controls and text room to breathe. Follow the [design guide](docs/design.md#the-learning-studio) for spacing. Use `AppKbd` for shortcut hints and `AppScrollArea` for app-owned scrolling regions. Keep appearance controls in Settings.

Check installed versions and the generated `.nuxt/ui/` themes before changing a component. Use the [Tailwind Variants documentation index](https://www.tailwind-variants.org/llms.txt) to find the relevant API guide. Run `pnpm exec nuxt prepare` after module or ESLint changes and check the generated site under `/hello/`.

Use Nuxt DevTools in `pnpm dev` through the Nuxt dock or Shift+Alt+D. See the [local verification guide](docs/verification.md#run-locally). For new destinations, settings or practice tools, update the shared studio data and check the [command palette](app/components/studio/Search.vue) on desktop and mobile. Use `USelect` for short fixed lists and `USelectMenu` for searchable choices.

Keep the static deployment, local progress model and English interface in mind when applying skills. Report changes to authentication, persistence, routes or test infrastructure for review before implementing them.

When a change affects the design, content, behavior, architecture or release process, update the relevant documents in `docs/` alongside the change. Keep implemented features, approved targets and proposals distinct. Record verification results only for checks actually run.
