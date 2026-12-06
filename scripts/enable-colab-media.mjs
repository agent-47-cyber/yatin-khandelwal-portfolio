import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const mediaDir = path.join(root, "public", "media");
const targetTs = path.join(root, "src", "data", "media.ts");

const SCENE_IDS = Array.from({ length: 30 }, (_, i) =>
  `tsushima-${String(i + 1).padStart(2, "0")}`
);

const resolved = Object.fromEntries(
  SCENE_IDS.map((id) => {
    const filename = `${id}.mp4`;
    const exists = fs.existsSync(path.join(mediaDir, filename));
    return [id, exists ? `/media/${filename}` : null];
  })
);

const output = `// Auto-updated by scripts/enable-colab-media.mjs when Colab motion .mp4 files are placed in public/media/
export const COLAB_MEDIA: Record<string, string | null> = ${JSON.stringify(resolved, null, 2)};
`;

fs.writeFileSync(targetTs, output, "utf8");
console.log("Updated src/data/media.ts:", Object.values(resolved).filter(Boolean).length, "active videos out of", SCENE_IDS.length);
