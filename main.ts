import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text = "Two stars: I have just eaten on the Moon, where Apollo's bootprints grace the hushed dining room; avoid the gritty tasting menu, whose bill includes a cleaning fee, though the waiter says my crumbs now qualify for preservation.";

const codePoints = [...text].length;
if (text.trim().length === 0 || codePoints > 240) {
  throw new Error('Review must contain 1 to 240 code points');
}
if (codePoints < 215 || codePoints > 238) {
  throw new Error('Review must meet the editorial target of 215 to 238 code points');
}
if (/[\r\n\u2028\u2029]/u.test(text)) {
  throw new Error('Review must occupy one line');
}
if (!text.endsWith('.') || /[.!?]/u.test(text.slice(0, -1))) {
  throw new Error('Review must be exactly one sentence');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8');
