import assert from "node:assert/strict";
import { contentRoutes } from "../shared/data/routes.ts";
import { startStaticServer } from "./serve-static.mjs";

const server = await startStaticServer();
const origin = `http://127.0.0.1:${server.address().port}`;
try {
    const home = await fetch(origin + "/hello");
    assert.equal(home.url, origin + "/hello/");
    assert.equal(home.status, 200);
    const assets = new Set();
    for (const route of contentRoutes) {
        const response = await fetch(origin + "/hello" + route);
        assert.equal(response.status, 200, route);
        const html = await response.text();
        for (const [, url] of html.matchAll(/\s(?:href|src)="(\/hello\/(?:_nuxt\/|_ipx\/|[^"]*_payload\.json)[^"]*)"/g)) {
            assets.add(url);
        }
        for (const [, srcset] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
            for (const candidate of srcset.split(",")) {
                const url = candidate.trim().split(/\s+/)[0];
                assert.ok(url.startsWith("/hello/"), url);
                assets.add(url);
            }
        }
    }
    for (const asset of assets) {
        const response = await fetch(origin + asset, { method: "HEAD" });
        assert.equal(response.status, 200, asset);
    }
    for (const missing of ["/hello/missing", "/Hello/", "/hello/hello/", "/hello/library/unknown"]) {
        assert.equal((await fetch(origin + missing)).status, 404, missing);
    }
    console.log(`Verified ${contentRoutes.length} routes and ${assets.size} linked resources under /hello/.`);
}
finally {
    server.close();
}
