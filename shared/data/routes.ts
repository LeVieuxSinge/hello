import { lesson, words } from "./mandarin.ts";
import { destinations, tools } from "./studio.ts";
import { recommended, rules } from "./lessons.ts";

export const lessonPath = `/learn/${lesson.id}`;
export const rulePath = "/learn/rules/questions-with-ma";
export const reviewPath = "/practice/review";
export const lessonIds = recommended;
export const lessonUrl = (id: string) => `/learn/${id}`;
export const ruleUrl = (id: string) => `/learn/rules/${id}`;

export const contentRoutes = [
    ...destinations.map(item => item.path),
    ...lessonIds.map(lessonUrl),
    ...rules.map(rule => ruleUrl(rule.id)),
    reviewPath,
    ...words.map(word => `/library/${word.id}`),
    ...tools.map(tool => `/practice/${tool.id}`),
];
