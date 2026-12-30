import { lesson, words } from "./mandarin.ts";
import { navigation, tools } from "./studio.ts";

export const lessonPath = `/learn/${lesson.id}`;
export const rulePath = "/learn/rules/questions-with-ma";
export const reviewPath = "/practice/review";

export const contentRoutes = [
    ...navigation.map(item => item.path),
    "/settings", lessonPath, rulePath, reviewPath,
    ...words.map(word => `/library/${word.id}`),
    ...tools.map(tool => `/practice/${tool.id}`),
];
