// The Lantern Keeper's Study
// Entry point: prints the game dossier, or serves game/ with --serve.
// Plain TypeScript for Node 22+, built-in modules only, no imports
// from outside the standard library.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const TITLE = "The Lantern Keeper's Study";
const TAGLINE = "One room. Three locks. One stormy night.";

const DOSSIER: string = [
  "",
  "  " + TITLE,
  "  " + TAGLINE,
  "  " + "=".repeat(TITLE.length),
  "",
  "  The iron door of the lighthouse keeper's study has slammed shut",
  "  behind you. Rain hammers the storm window, a ship waits in the",
  "  dark, and the great lantern must be lit by dawn. Everything you",
  "  need is hidden in plain sight in a single room: a bookshelf of",
  "  logbooks, a painting of the night the light held, a clock with",
  "  a dial lock, a brass safe with a keypad, and a padlocked door.",
  "",
  "  HOW TO PLAY",
  "  -----------",
  "  Click glowing hotspots to examine the room and pick up items.",
  "  Click an inventory item to select it, then click where to use",
  "  it. Solve the three locks in order and escape before dawn.",
  "  The timer runs from your first click; three hints are yours",
  "  to spend, and your rating depends on speed and hints left.",
  "",
  "  THE PUZZLE CHAIN",
  "  ----------------",
  "  1. Read the keeper's note on the desk: it names the harbour-flag",
  "     order of four coloured logbooks on the shelf.",
  "  2. Click the logbooks crimson, sea-teal, amber, violet. The",
  "     desk drawer clicks open, holding a screwdriver.",
  "  3. Unscrew the clock's panel. The painting's tiny clock reads",
  "     11:47, so set the dial lock to that hour. A compartment",
  "     opens with a battery inside.",
  "  4. Put the battery in the radio's UV lantern. Violet writing",
  "     blooms on the wall: the four-digit code 7391.",
  "  5. Type the code on the safe keypad and take the brass key.",
  "  6. Unlock the padlocked iron door and climb to the lantern.",
  "",
  "  CONTROLS",
  "  --------",
  "  Mouse        hover to highlight a hotspot, click to examine,",
  "               take, or use the selected inventory item",
  "  H            spend a hint (three per game)",
  "  R            restart the night",
  "  0-9          type on the safe keypad while it is open",
  "  Backspace    clear the keypad entry",
  "  Enter        submit the keypad code",
  "  Escape       close the open panel",
  "",
  "  TECHNOLOGY",
  "  ----------",
  "  One self-contained game/index.html: Canvas 2D room art, DOM",
  "  HUD, inventory and panels, WebAudio-synthesised clicks, creaks",
  "  and bells. No network, no external libraries. Screenshot states",
  "  are built in via ?shot=start, ?shot=play and ?shot=end.",
  "",
  "  Run with --serve to play it in a browser:",
  "    node main.ts --serve        (then open the printed address)",
  "",
].join("\n");

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

function serve(port: number): void {
  const root: string = join(fileURLToPath(new URL(".", import.meta.url)), "game");
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      const rel: string = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      const filePath: string = normalize(join(root, rel));
      if (!filePath.startsWith(root)) {
        res.writeHead(403, { "Content-Type": "text/plain" });
        res.end("Forbidden");
        return;
      }
      const body: Buffer = await readFile(filePath);
      res.writeHead(200, {
        "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(body);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
    }
  });
  server.listen(port, () => {
    console.log(TITLE + " is being served from " + root);
    console.log("Open http://localhost:" + port + "/ in your browser. Ctrl+C to stop.");
  });
}

const args: string[] = process.argv.slice(2);
if (args.includes("--serve")) {
  const portArg: string | undefined = args.find((a: string) => a.startsWith("--port="));
  const port: number = portArg ? Number(portArg.slice("--port=".length)) : 4173;
  serve(Number.isFinite(port) && port > 0 ? port : 4173);
} else {
  console.log(DOSSIER);
}
