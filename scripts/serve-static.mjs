import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(".output/public");
const type = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".json": "application/json",
    ".css": "text/css",
    ".woff2": "font/woff2",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
};

async function serve(request, response) {
    const url = new URL(request.url, "http://localhost");
    if (url.pathname === "/hello") {
        response.writeHead(301, { Location: "/hello/" + url.search }).end();
        return;
    }
    if (!url.pathname.startsWith("/hello/")) throw new Error("Unknown path");
    const path = resolve(root, decodeURIComponent(url.pathname.slice("/hello/".length)));
    if (path !== root && !path.startsWith(root + sep)) throw new Error("Invalid path");
    const file = (await stat(path)).isDirectory() ? resolve(path, "index.html") : path;
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": type[extname(file)] ?? "application/octet-stream" });
    response.end(request.method === "HEAD" ? undefined : body);
}

export async function startStaticServer(port = 0) {
    const notFound = await readFile(resolve(root, "404.html"));
    const server = createServer((request, response) => {
        serve(request, response).catch(() => {
            response.writeHead(404, { "Content-Type": type[".html"] }).end(notFound);
        });
    });
    await new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(port, "127.0.0.1", resolve);
    });
    return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const server = await startStaticServer(4173);
    console.log(`Preview at http://127.0.0.1:${server.address().port}/hello/`);
}
