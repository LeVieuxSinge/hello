import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { contentRoutes } from "../shared/data/routes.ts";

const root = ".output/public";
const files = await readdir(root, { recursive: true });
const blocked = /pinyin-syllables|_fetchSounds|\.(mp3|wav|ogg|webm|m4a|aac|flac|opus|ts|ps1|map)$/i;
assert.ok(files.includes(".nojekyll"));
assert.ok(files.includes("licenses/ARPHICPL.TXT") || files.includes("licenses\\ARPHICPL.TXT"));
assert.ok(files.some(path => path.endsWith(".woff2")));
for (const name of files) {
    assert.doesNotMatch(name, blocked);
    if (!/\.(html|js|json|css)$/i.test(name)) continue;
    const body = await readFile(join(root, name), "utf8");
    assert.doesNotMatch(body, /pinyin-syllables|_fetchSounds|\/Hello\/|\/hello\/hello\//);
}
for (const route of contentRoutes) {
    const html = await readFile(join(root, route, "index.html"), "utf8");
    assert.match(html, /<title>[^<]*Hello<\/title>/);
    assert.match(html, /src="\/hello\/_nuxt\//);
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
        assert.ok(url.startsWith("/hello/"), url);
        await stat(join(root, url.split("?")[0].slice("/hello/".length)));
    }
}
console.log(`Checked ${files.length} generated paths and ${contentRoutes.length} HTML pages.`);
