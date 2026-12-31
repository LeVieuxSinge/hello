<script setup lang="ts">
import { navigation, destinations, settingsLink } from "#shared/data/studio";
import { tv } from "tailwind-variants";

const sidebar = tv({
    slots: {
        root: "-my-3 hidden h-dvh w-68 shrink-0 self-start transition-[width] duration-320 ease-studio desktop:flex",
        header: "relative mb-6 h-11 transition-[margin-bottom] duration-320 ease-studio after:pointer-events-none after:absolute after:top-23 after:start-2 after:h-px after:w-8 after:bg-line after:opacity-0 after:transition-opacity [@media(max-height:820px)]:mb-4",
        toggle: "absolute top-0 end-0 grid h-11 w-12 place-items-center rounded-sm text-muted transition-[top,background-color,color] duration-320 ease-studio hover:bg-jade-soft hover:text-jade-text focus-visible:bg-jade-soft",
        heading: "mt-5.5 mb-1.5 h-5 px-3.5 text-[13px] leading-5 tracking-normal text-muted transition-[height,margin] duration-320 ease-studio [@media(max-height:820px)]:mt-4",
        label: "whitespace-nowrap transition-opacity delay-150",
    },
    variants: {
        collapsed: {
            true: {
                root: "w-20",
                header: "mb-14 after:opacity-100 after:delay-150 [@media(max-height:820px)]:mb-13",
                toggle: "top-11",
                heading: "mt-4 mb-0 h-0 overflow-hidden [@media(max-height:820px)]:mt-2",
                label: "opacity-0 delay-0",
            },
        },
    },
});

const navigationLink = tv({
    base: "text-muted font-medium",
    variants: {
        mobile: {
            true: "group grid h-18 place-content-center justify-items-center gap-1 text-[11px]",
            false: "flex h-12 items-center gap-3 overflow-hidden rounded-sm border border-transparent px-3.25 transition [@media(max-height:820px)]:h-11 hover:bg-jade-soft hover:text-jade-text",
        },
        selected: { true: "text-jade-text" },
    },
    compoundVariants: [
        { mobile: false, selected: true, class: "border-control bg-default font-semibold shadow-control" },
    ],
    defaultVariants: { mobile: false },
});

const route = useRoute();
const { state, preference } = useLearning();
const { searchOpen } = useStudio();
const collapsed = computed(() => state.value.preferences.collapsed);
const rail = computed(() => sidebar({ collapsed: collapsed.value }));
const active = (path: string) => route.path === path || (path !== "/" && route.path.startsWith(path + "/"));

function toggle() {
    preference("collapsed", !collapsed.value);
}

let goPressedAt = 0;
useEventListener("keydown", (event: KeyboardEvent) => {
    const previous = goPressedAt;
    goPressedAt = 0;
    const target = event.target;
    if (event.defaultPrevented || event.isComposing || event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, [role=textbox], [role=combobox], [role=listbox]"))) return;
    if (document.querySelector("[role=dialog][data-state=open], [role=alertdialog][data-state=open]")) return;

    const key = event.key.toUpperCase();
    if (key === "G") {
        goPressedAt = event.timeStamp;
        return;
    }
    if (!previous || event.timeStamp - previous > 1000) return;
    const destination = destinations.find(item => item.shortcut === key);
    if (destination) navigateTo(destination.path);
});
</script>

<template>
    <AppScrollArea
        as="aside"
        :class="rail.root()"
        aria-label="Learning studio"
    >
        <div class="flex min-h-full flex-col px-4 py-5 *:shrink-0 [@media(max-height:820px)]:py-3">
            <div :class="rail.header()">
                <StudioRailHint
                    text="Hello · 你好 (nǐ hǎo)"
                    :disabled="!collapsed"
                >
                    <StudioBrand :compact="collapsed" />
                </StudioRailHint>
                <StudioRailHint
                    text="Expand sidebar"
                    :disabled="!collapsed"
                >
                    <button
                        :class="rail.toggle()"
                        :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
                        :aria-expanded="!collapsed"
                        type="button"
                        @click="toggle"
                    >
                        <UIcon
                            :name="collapsed ? 'i-lucide-panel-left-open' : 'i-lucide-panel-left-close'"
                            class="size-5"
                        />
                    </button>
                </StudioRailHint>
            </div>
            <StudioLanguage :compact="collapsed" />
            <StudioRailHint
                text="Search"
                :keys="['meta', 'K']"
                :disabled="!collapsed"
            >
                <UButton
                    color="neutral"
                    variant="ghost"
                    icon="i-lucide-search"
                    :class="navigationLink({ class: 'mt-4 justify-start bg-transparent text-[15px]' })"
                    aria-label="Search"
                    aria-keyshortcuts="Control+K Meta+K"
                    aria-haspopup="dialog"
                    @click="searchOpen = true"
                >
                    <span :class="rail.label()">Search</span>
                    <AppKbd
                        :keys="['meta', 'K']"
                        :class="rail.label({ class: 'ms-auto' })"
                        aria-hidden="true"
                    />
                </UButton>
            </StudioRailHint>
            <nav
                class="flex grow flex-col gap-1"
                aria-label="Primary"
            >
                <h2
                    :class="rail.heading()"
                    :aria-hidden="collapsed"
                >
                    <span :class="rail.label()">Main menu</span>
                </h2>
                <template
                    v-for="item in destinations"
                    :key="item.path"
                >
                    <StudioChecklist
                        v-if="item === settingsLink"
                        :collapsed="collapsed"
                        class="mt-auto mb-2"
                    />
                    <StudioRailHint
                        :text="item.name"
                        :keys="['G', item.shortcut]"
                        :disabled="!collapsed"
                    >
                        <NuxtLink
                            :to="item.path"
                            :class="navigationLink({ selected: active(item.path) })"
                            :aria-current="active(item.path) ? 'page' : undefined"
                            :aria-label="item.name"
                            :aria-description="`Press G then ${item.shortcut}`"
                        >
                            <UIcon
                                :name="item.icon"
                                class="size-5 shrink-0"
                            />
                            <span :class="rail.label()">{{ item.name }}</span>
                        </NuxtLink>
                    </StudioRailHint>
                </template>
            </nav>
        </div>
    </AppScrollArea>
    <nav
        class="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-default bg-panel pb-[env(safe-area-inset-bottom)] desktop:hidden"
        aria-label="Mobile navigation"
    >
        <NuxtLink
            v-for="item in navigation"
            :key="item.path"
            :to="item.path"
            :class="navigationLink({ mobile: true, selected: active(item.path) })"
            :aria-current="active(item.path) ? 'page' : undefined"
        >
            <span class="grid h-7.75 w-11 place-items-center rounded-sm group-aria-[current=page]:bg-jade-soft"><UIcon
                :name="item.icon"
                class="size-5"
            /></span>
            {{ item.name }}
        </NuxtLink>
    </nav>
</template>
