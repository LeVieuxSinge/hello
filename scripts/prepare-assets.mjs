import { copyFile, mkdir } from "node:fs/promises";

const directory = "public/licenses";
await mkdir(directory, { recursive: true });
const licenses = {
    "ARPHICPL.TXT": "hanzi-writer-data/ARPHICPL.TXT",
    "hanzi-writer.txt": "hanzi-writer/LICENSE",
    "instrument-sans.txt": "@fontsource-variable/instrument-sans/LICENSE",
    "lora.txt": "@fontsource-variable/lora/LICENSE",
    "noto-sans-sc.txt": "@fontsource/noto-sans-sc/LICENSE",
    "noto-serif-sc.txt": "@fontsource/noto-serif-sc/LICENSE",
};
for (const [name, source] of Object.entries(licenses)) {
    await copyFile(`node_modules/${source}`, `${directory}/${name}`);
}
