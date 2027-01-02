<script setup lang="ts">
import type { CommandPaletteGroup } from "@nuxt/ui";
import { activities, language, lesson, words } from "#shared/data/mandarin";
import { lessonPath, reviewPath, lessonUrl, ruleUrl } from "#shared/data/routes";
import { chapterById } from "#shared/data/course";
import { recommended, rules } from "#shared/data/lessons";
import { destinations, readingSettings, tools } from "#shared/data/studio";
import { activityStatus, normalizeSearch, searchWords } from "#shared/utils/learning";

const { searchOpen } = useStudio();
const { state, preference, progress } = useLearning();
const query = shallowRef("");
const input = { "type": "search", "aria-label": "Search commands and words" } as const;

const pageKeywords: Record<string, string> = {
    "/library": "words vocabulary dictionary",
    "/practice": "tools exercises",
    "/settings": "preferences voice playback speed theme appearance light dark",
};
const pages = destinations.map(item => ({
    label: item.name,
    keywords: pageKeywords[item.path],
    to: item.path,
    icon: item.icon,
    keys: ["G", item.shortcut],
}));
const practice = [
    { label: "Smart Review", to: reviewPath, icon: "i-lucide-refresh-cw", description: "Vocabulary recall" },
    ...tools.map(tool => ({
        label: tool.name,
        description: tool.description,
        icon: tool.icon,
        to: `/practice/${tool.id}`,
    })),
];
const settings = computed(() => readingSettings.map(({ id, title, detail }) => {
    const enabled = state.value.preferences[id];
    return {
        label: title,
        description: enabled ? "On · Turn off" : "Off · Turn on",
        keywords: detail,
        icon: enabled ? "i-lucide-toggle-right" : "i-lucide-toggle-left",
        onSelect: () => preference(id, !enabled),
    };
}));
const lessons = computed(() => [
    { label: language.name, description: "Beginner, Intermediate & Advanced", keywords: "courses", icon: "i-lucide-book-open", to: "/learn" },
    ...recommended.filter(id => id !== lesson.id).map(id => ({
        label: chapterById[id]!.title,
        keywords: [chapterById[id]!.level, chapterById[id]!.goal, chapterById[id]!.position],
        description: chapterById[id]!.goal,
        icon: "i-lucide-book-open",
        to: lessonUrl(id),
    })),
    {
        label: lesson.title,
        keywords: "lessons",
        description: `${lesson.topic} · ${activities.length} activities`,
        icon: "i-lucide-book-open",
        to: progress.value.finished ? `${lessonPath}?replay=1` : lessonPath,
    },
    ...activities.map((item, index) => ({
        label: item.title,
        description: `${index + 1} · ${item.skill} · ${activityStatus(state.value, item.id)}`,
        icon: "i-lucide-list-checks",
        to: { path: lessonPath, query: { activity: item.id } },
    })),
]);
const wordItems = computed(() => {
    const key = normalizeSearch(query.value);
    return searchWords(words, query.value).map(word => ({
        label: word.pinyin,
        description: word.meaning,
        text: word.text,
        to: `/library/${word.id}`,
        exact: [word.text, word.pinyin, word.meaning, word.numbered, word.canonical, word.spoken].some(value => normalizeSearch(value) === key),
    })).sort((a, b) => Number(b.exact) - Number(a.exact));
});
const groups = computed<CommandPaletteGroup[]>(() => {
    const wordGroup = { id: "words", label: "Words", slot: "word", ignoreFilter: true, items: wordItems.value };
    const exactWord = wordItems.value[0]?.exact;
    return [
        ...(exactWord ? [wordGroup] : []),
        { id: "navigation", label: "Navigation", items: pages },
        { id: "settings", label: "Quick settings", items: settings.value },
        { id: "lessons", label: "Courses & lessons", items: lessons.value },
        {
            id: "rules",
            label: "Rules",
            items: [
                { label: "All rules", to: "/learn?tab=rules", icon: "i-lucide-book-open" },
                ...rules.map(rule => ({
                    label: rule.title, description: rule.goal, to: ruleUrl(rule.id), icon: "i-lucide-message-circle",
                })),
            ],
        },
        ...(exactWord ? [] : [wordGroup]),
        { id: "practice", label: "Practice tools", items: practice },
    ];
});

defineShortcuts({
    meta_k: {
        usingInput: true,
        handler: () => {
            if (document.querySelector("[role=dialog][data-state=open], [role=alertdialog][data-state=open], [role=listbox][data-state=open]")) return;
            searchOpen.value = true;
        },
    },
});

watch(searchOpen, (open) => {
    if (!open) query.value = "";
});
</script>

<template>
    <UModal
        v-model:open="searchOpen"
        title="Search"
        :ui="{ content: 'max-w-xl' }"
    >
        <template #content>
            <AppScrollArea
                sticky-header
                class="h-[min(560px,75dvh)]"
            >
                <UCommandPalette
                    v-model:search-term="query"
                    :groups="groups"
                    :fuse="{ resultLimit: 40, fuseOptions: { keys: ['label', 'description', 'keywords'] } }"
                    :input="input"
                    class="min-h-full"
                    placeholder="Search commands or words…"
                    close
                    @update:open="searchOpen = $event"
                    @update:model-value="searchOpen = false"
                >
                    <template #item-trailing="{ item }">
                        <AppKbd
                            v-if="item.keys"
                            :keys="item.keys"
                            class="ms-auto hidden lg:inline-flex"
                        />
                    </template>
                    <template #word-leading="{ item }">
                        <span
                            lang="zh-Hans"
                            class="grid min-h-9 min-w-9 shrink-0 place-items-center rounded-[10px] bg-secondary px-1.5 font-hanzi text-lg font-medium text-paper-ink"
                        >{{ item.text }}</span>
                    </template>
                    <template #empty>
                        No matches. Try a page name, a word or pinyin.
                    </template>
                </UCommandPalette>
            </AppScrollArea>
        </template>
    </UModal>
</template>
