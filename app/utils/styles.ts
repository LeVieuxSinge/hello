import { tv } from "tailwind-variants";

export const panelStyle = tv({
    base: "min-w-0 [&_p]:text-pretty",
    variants: {
        kind: {
            card: "rounded-[20px] border border-default bg-default p-6 max-desktop:p-5",
            note: "rounded-md bg-jade-soft px-6 py-5.5 max-desktop:p-5",
            link: "rounded-card border border-default bg-default text-start transition duration-150 ease-studio hover:-translate-y-0.5 hover:border-hover-line hover:shadow-panel",
        },
    },
    defaultVariants: { kind: "card" },
});

export const toneStyle = tv({
    variants: {
        tone: {
            jade: "bg-jade-soft text-jade-text",
            paper: "bg-secondary text-paper-ink",
            violet: "bg-violet-soft text-violet-ink",
            clay: "bg-clay-soft text-error",
        },
    },
});

export const tileStyle = tv({
    extend: toneStyle,
    base: "inline-grid size-9 shrink-0 place-items-center rounded-[11px] text-xl max-desktop:size-8",
});

export const feedbackStyle = tv({
    extend: toneStyle,
    base: "rounded-[14px] p-4",
    defaultVariants: { tone: "jade" },
});
