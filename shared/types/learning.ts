export interface Phrase {
    text: string;
    pinyin: string;
    meaning: string;
}

export interface Word extends Phrase {
    id: string;
    category: "Drinks" | "Ordering" | "Questions";
    note: string;
    examples: string[];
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
}

export interface ReviewItem {
    wordId: string;
    due: number;
    repetitions: number;
}

export interface LearningState {
    version: 1;
    lesson: {
        current: string;
        completed: string[];
        previous: string[];
        answers: Record<string, Answer>;
        attempts: Record<string, boolean[]>;
    };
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
