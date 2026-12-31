const selectSlots = {
    base: "min-h-11 rounded-sm bg-default text-default ring-default focus-visible:ring-primary",
    trailingIcon: "text-muted transition-transform group-data-[state=open]:rotate-180",
    content: "rounded-sm shadow-panel",
    item: "min-h-10 items-center before:rounded-[10px] data-highlighted:not-data-disabled:before:bg-jade-soft",
    itemLabel: "whitespace-normal break-words",
};

export default defineAppConfig({
    ui: {
        colors: { primary: "jade", secondary: "paper", error: "clay" },
        tv: { twMergeConfig: { extend: { theme: { text: ["caption"] } } } },
        button: {
            slots: {
                base: "justify-center rounded-sm font-semibold transition duration-150 ease-studio focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
            },
            variants: {
                size: {
                    sm: { base: "min-h-9 px-2.5 text-caption max-desktop:min-h-10", leadingIcon: "size-4", trailingIcon: "size-4" },
                    md: { base: "min-h-11 px-4.5 text-sm max-desktop:px-3.5" },
                },
                square: { true: "size-10 min-h-10 shrink-0" },
                variant: {
                    solid: "enabled:active:scale-[.98]",
                    soft: "enabled:active:scale-[.98]",
                },
            },
            compoundVariants: [
                { color: "primary", variant: "solid", class: "text-on-jade hover:bg-primary hover:brightness-95 active:bg-primary" },
                { color: "secondary", variant: "solid", class: "text-paper-ink hover:bg-secondary hover:brightness-95 active:bg-secondary" },
                { color: "error", variant: "solid", class: "text-on-error hover:bg-error hover:brightness-95 active:bg-error" },
                { color: "primary", variant: "soft", class: "bg-jade-soft text-jade-text hover:bg-jade-soft hover:brightness-95 active:bg-jade-soft disabled:bg-jade-soft" },
                { color: "primary", variant: "ghost", class: "text-jade-text hover:bg-jade-soft active:bg-jade-soft focus-visible:bg-jade-soft" },
                { color: "neutral", variant: "ghost", class: "bg-default text-muted hover:bg-jade-soft hover:text-jade-text active:bg-jade-soft focus-visible:bg-jade-soft" },
                {
                    color: "neutral",
                    variant: "outline",
                    class: "bg-default text-muted ring-default hover:bg-default hover:ring-control active:bg-default aria-pressed:bg-jade-soft aria-pressed:text-jade-text aria-pressed:ring-control aria-pressed:shadow-control",
                },
            ],
        },
        input: {
            slots: { base: "rounded-sm", leadingIcon: "text-muted" },
            variants: { size: { xl: { base: "min-h-11 text-base desktop:text-sm" } } },
        },
        select: { slots: selectSlots },
        selectMenu: { slots: selectSlots },
        commandPalette: {
            slots: {
                input: "sticky top-0 z-10 bg-default",
                content: "overflow-visible",
                viewport: "overflow-visible p-2",
                label: "text-muted",
                item: "min-h-11 items-center before:rounded-sm",
                itemLabelBase: "font-medium",
                itemDescription: "text-caption",
                empty: "text-muted",
            },
            variants: {
                size: {
                    md: {
                        input: "[&>input]:text-base",
                        label: "px-3 py-2 text-caption",
                        item: "gap-3 px-3 py-2 text-sm",
                    },
                },
                active: {
                    true: { item: "before:bg-canvas data-highlighted:before:bg-jade-soft", itemLeadingIcon: "text-jade-text" },
                    false: {
                        item: "data-highlighted:not-data-disabled:before:bg-jade-soft",
                        itemLeadingIcon: "text-muted group-data-highlighted:not-group-data-disabled:text-jade-text",
                    },
                },
            },
        },
        collapsible: { slots: { content: "overflow-hidden" } },
        switch: {
            slots: { base: "data-[state=unchecked]:bg-track", thumb: "bg-default shadow-control" },
        },
        modal: {
            slots: {
                content: "rounded-[22px] text-default",
                title: "text-lg",
                footer: "justify-end gap-3",
            },
        },
        popover: { slots: { content: "rounded-card text-default" } },
        tooltip: {
            slots: {
                content: "h-9 gap-3 rounded-sm bg-tooltip px-3 text-sm text-tooltip-ink shadow-lg ring-0",
                arrow: "fill-tooltip stroke-none",
            },
        },
        kbd: {
            base: "rounded-[6px] font-sans tracking-wide",
            compoundVariants: [
                { color: "neutral", variant: "outline", class: "bg-default text-muted ring-default" },
                { color: "neutral", variant: "soft", class: "bg-tooltip-ink/10 text-tooltip-ink" },
            ],
        },
    },
});
