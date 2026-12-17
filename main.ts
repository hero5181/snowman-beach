// Snowman on His First Beach Job — entrypoint (Node 22, standard library
// only). The original 1024x1024 picture lives beside this file as entry.png;
// running the program copies it to /output/entry.png for the judge.
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly rather than ship a picture the gate would reject: the PNG
// signature must be intact and the IHDR must say 1024x1024, under 1 MiB.
const head = readFileSync(source).subarray(0, 24);
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!signature.every((byte, i) => head[i] === byte)) throw new Error('entry.png: bad PNG signature');
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width !== 1024 || height !== 1024) throw new Error(`entry.png: ${width}x${height}, want 1024x1024`);
if (statSync(source).size > 1024 * 1024) throw new Error('entry.png: over 1 MiB');

mkdirSync(out, { recursive: true });
copyFileSync(source, join(out, 'entry.png'));
console.log(`entry.png 1024x1024, ${statSync(source).size} bytes -> ${out}`);
