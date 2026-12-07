// news-image-20261207 — front-page image reproducer.
//
// What this program does: it takes the bundled front-page PNG that sits
// next to this file (entry.png, drawn by build/render.py from the
// researched 7 December 2026 stories) and places an exact copy of it at
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png).
//
// Why a copy instead of drawing at run time: the contest gives the
// program no network and 60 seconds, and requires two runs to write the
// same bytes. Copying a fixed, already-checked image makes both runs
// trivially identical, and the gates below make sure the bundled file
// really is the image we checked (PNG, 1024x1024, at most 1 MiB) before
// anything is written.
//
// Runs on Node 22+ with built-in modules only. No network, no
// dependencies, no randomness, no clock reads.

import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1_048_576;
const WANT_W = 1024;
const WANT_H = 1024;

// First eight bytes of every PNG file.
const PNG_HEAD = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function die(msg) {
  console.error("error: " + msg);
  process.exit(1);
}

// Read width/height out of the PNG IHDR chunk (bytes 16..23).
// Returns null when the buffer is not a PNG at all.
// A well-formed IHDR chunk carries exactly 13 bytes of data
// (width, height, bit depth, colour type, compression, filter,
// interlace), so a length field other than 13 means the chunk is
// malformed even when the magic and the "IHDR" label look right.
function pngDims(buf) {
  if (buf.length < 24) return null;
  for (let i = 0; i < 8; i++) {
    if (buf[i] !== PNG_HEAD[i]) return null;
  }
  if (buf.readUInt32BE(8) !== 13) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

async function run() {
  const here = dirname(fileURLToPath(import.meta.url));
  const src = join(here, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const dst = join(outDir, "entry.png");

  let info;
  try {
    info = await stat(src);
  } catch {
    die("bundled image missing: " + src);
  }
  if (!info.isFile()) die("bundled entry is not a file: " + src);
  if (info.size > LIMIT_BYTES) {
    die(`bundled image is ${info.size} bytes, over the 1 MiB limit`);
  }

  const bytes = await readFile(src);
  const dims = pngDims(bytes);
  if (dims === null) die("bundled image is not a PNG file");
  if (dims.w !== WANT_W || dims.h !== WANT_H) {
    die(`expected ${WANT_W}x${WANT_H}, got ${dims.w}x${dims.h}`);
  }

  await mkdir(dirname(dst), { recursive: true });
  await writeFile(dst, bytes);

  // Prove the copy is exact before reporting success.
  const back = await readFile(dst);
  if (!back.equals(bytes)) {
    die("written copy differs from the bundled image");
  }
  console.log(
    `ok: entry.png ${bytes.length} bytes ${dims.w}x${dims.h} -> ${dst}`,
  );
}

run().catch((err) => die(err instanceof Error ? err.message : String(err)));
