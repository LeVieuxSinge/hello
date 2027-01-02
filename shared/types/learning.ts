export interface Phrase {
    text: string;
    pinyin: string;
    meaning: string;
}

export interface Word extends Phrase {
    id: string;
    category: string;
    note: string;
    examples: string[];
}

export type Level = "beginner" | "intermediate" | "advanced";
export type Scenario = "classmate" | "photo" | "meetup" | "cafe" | "gift" | "visit";

export interface Chapter {
    id: string;
    title: string;
    goal: string;
}

export interface Unit extends Chapter {
    level: Level;
    scenario: Scenario;
    chapters: Chapter[];
}

export interface Sense extends Word {
    canonical: string;
    numbered: string;
    spoken: string;
    partOfSpeech: string;
    counters: string[];
    kind: "word" | "phrase";
    characters: string[];
    source: string;
    related: string[];
}

export interface Rule extends Chapter {
    explanation: string;
    examples: [string, string];
    quiz: [string, string];
    feedback: string;
    lessons: string[];
    question?: string;
    retry?: string;
}

export interface Prompt {
    cue: string;
    model: string;
    hint: string;
    feedback: string;
    mistake: string;
    alternatives?: string[];
    choices?: string[];
    expected?: string;
    tiles?: string[];
    audio?: string;
    /** A written source to consult before responding. */
    passage?: string;
    /** Opening line of a conversation that continues in the model. */
    opening?: string;
    /** Each group describes one detail. Any of its forms can express it. */
    details?: { label: string; forms: string[] }[];
    paragraphs?: number;
    checklist?: string[];
    revision?: string;
}

export interface Task {
    id: string;
    skill: "recognition" | "listening" | "speaking" | "handwriting" | "typing" | "tiles";
    prompts: Prompt[];
    review: string;
    checklist?: string[];
    beforeModel?: boolean;
}

export interface LessonContent {
    situation: string;
    role: string;
    introduced: string[];
    recalled: string[];
    models: string[];
    alternateModels?: string[];
    explanation: string;
    rule?: string;
    tasks: Task[];
    recap: string;
    application: string;
    recall?: string;
    source?: string;
    refresher?: string;
    recallLesson?: string;
    context?: [string[], string[]];
    preparation?: Phrase[];
    dialogue?: [string, string];
}

export interface LessonScript {
    situation: string;
    explanation: string;
    words: string[];
    first: Phrase;
    second: Phrase;
    response: Phrase;
    retry: Phrase;
    otherSource?: Phrase;
    followUp?: Phrase;
}

export interface Activity {
    id: string;
    title: string;
    words: string[];
    skill: string;
    hint: string;
    check?: "choice" | "order";
}

export interface PracticeTool {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: "jade" | "clay" | "violet";
}

export interface Answer {
    choice?: string;
    tiles?: readonly string[];
    correct?: boolean;
    text?: string;
    variant?: number;
    help?: "hint" | "model" | "reading";
    priorHelp?: "hint" | "model";
    reflection?: readonly string[];
    attempted?: boolean;
    reading?: boolean;
    revised?: boolean;
    firstDraft?: string;
}

export interface Evidence {
    lessonId?: string;
    activity: string;
    skill: Task["skill"] | "reading" | "tracing";
    help: "none" | "hint" | "model";
    outcome: "correct" | "retry" | "reflection";
    variant: number;
    method?: "paper" | "screen";
}

export interface LessonRecord {
    replays: number;
    current: string;
    completed: string[];
    previous: string[];
    answers: Record<string, Answer>;
    attempts: Record<string, boolean[]>;
    evidence: Evidence[];
}

export interface ReviewItem {
    wordId: string;
    due: number;
    repetitions: number;
}

export interface LanguageRecord {
    version: 2;
    currentLesson: string;
    practice: Evidence[];
    quiz: { attempts: number; correct: number };
    favorites: string[];
    studied: string[];
    characters: string[];
    review: ReviewItem[];
    reviews: number;
    guide: string[];
    preferences: {
        collapsed: boolean;
        pinyin: boolean;
        translations: boolean;
        autoplay: boolean;
        voice: string;
        rate: number;
    };
}

export interface LearningState extends LanguageRecord {
    lessons: Record<string, LessonRecord> & { "ordering-a-drink": LessonRecord };
}

export interface LegacyState extends Omit<LanguageRecord, "version" | "currentLesson" | "practice"> {
    version: 1;
    lesson: Omit<LessonRecord, "evidence" | "replays">;
}
