// PAPER LANTERN — Deck of the Dead
// Harness entry: copy the static game and screenshots into the output
// directory, then build the judging dossier with the kit's caps.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: DOSSIER_MAX_BYTES,
  max_images: DOSSIER_MAX_IMAGES,
  game_path_max_bytes: GAME_PATH_MAX_BYTES,
  index_html_max_bytes: INDEX_HTML_MAX_BYTES,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
  console.log("Paper Lantern dossier built:", JSON.stringify(dossier).length, "bytes");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("Dossier refused:", err.message);
    process.exit(1);
  }
  throw err;
}
