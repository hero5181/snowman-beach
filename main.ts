// Snowman on His First Beach Job — entrypoint (Node 22, standard library
// only). The original 1024x1024 picture lives beside this file as entry.png;
// running the program copies it to /output/entry.png for the judge.
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
copyFileSync(source, join(out, 'entry.png'));
console.log(`entry.png 1024x1024, ${statSync(source).size} bytes -> ${out}`);
