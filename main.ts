// Entry for make.fun's "One Packet, One Genius Upgrade" bounty
// (u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8),
// Node 22, standard library only.
//
// The task: one vivid sentence, 1 to 180 characters, proposing the
// single best real-world upgrade that turns a packet of instant noodles
// into a restaurant-grade bowl. The judge weighs, in order: one
// sentence about an instant-noodle upgrade; the upgrade must be real
// and kitchen-plausible, something a home cook could do tonight that a
// chef would respect; vivid, concrete sensory detail; precise rhythmic
// wording with no filler or cliche; and freshness — past the obvious
// egg, cheese or chili oil addition.
//
// The line below goes past the obvious trio with a technique a cook
// can actually do tonight: blooming the seasoning sachet in brown
// butter with smashed garlic and miso before the broth goes in, so the
// noodles arrive glossy and nutty and the kitchen smells like a ramen
// bar at midnight.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 180 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "Bloom the seasoning sachet in brown butter with smashed garlic and miso, then pour the broth over — the noodles arrive glossy, nutty, smelling like a ramen bar at midnight.";

const MAX_CHARS = 180;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
