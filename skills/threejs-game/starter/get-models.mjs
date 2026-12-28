// node get-models.mjs: puts the files named in models.json into public/models. Files that are already there stay.
// The name in the library is enough: { "file": "chest.glb", "slug": "pirate-gold-chest" }
// The low-poly models come from their copy on GitHub, which can also be reached behind the firewall of Copilot's cloud agent, all others from mint.gg.
// For a model from somewhere else give its address: { "file": "ship.glb", "url": "https://..." }
import { access, mkdir, readFile, writeFile } from "node:fs/promises";

const COPY = "https://raw.githubusercontent.com/mintdotgg/free-low-poly-models/bcb74f5d3b7d1f8e2488e3849a283381d7b40523/glb";
const folder = new URL("./public/models/", import.meta.url);
await mkdir(folder, { recursive: true });
const models = JSON.parse(await readFile(new URL("./models.json", import.meta.url), "utf8"));
// Every GLB begins with these four letters. An error page does not.
const isModel = bytes => bytes?.subarray(0, 4).toString() === "glTF";
const download = address => fetch(address).then(async answer => (answer.ok ? Buffer.from(await answer.arrayBuffer()) : null)).catch(() => null);

let failed = 0;
await Promise.all(models.map(async ({ file, slug, url }) => {
  if (!/^[\w-]+\.glb$/.test(file)) throw new Error(`"${file}" is no plain .glb file name.`);
  const target = new URL(file, folder);
  if (await access(target).then(() => true, () => false)) return;
  let bytes = null;
  for (const address of slug ? [`${COPY}/${slug}.glb`, `https://mint.gg/free-3d-models/download/${slug}.glb`] : [url]) {
    if (!isModel(bytes)) bytes = await download(address);
  }
  if (!isModel(bytes)) {
    failed += 1;
    console.error(`${file}: no GLB found for ${slug ?? url}`);
    return;
  }
  await writeFile(target, bytes);
  console.log(`${file}  ${Math.round(bytes.length / 1024)} KB`);
}));
if (failed) process.exitCode = 1;
