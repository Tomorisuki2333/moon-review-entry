// One Line: The Moon's Review of Earth. At most 140 characters, in the
// Moon's voice after four billion years of watching. Written to
// /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review =
  'Lovely oceans, dramatic weather, the tenants keep leaving flags in ' +
  'my front yard; four stars, would orbit again.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review + '\n');
console.log(join(outDir, 'entry.txt'));
