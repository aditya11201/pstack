// Checks every learn-with-me pattern scene against the hub's scene schema and its own diagram skeleton.
// Usage: node tests/learn-with-me-patterns.mjs <hubDir>
// Fails when a scene does not parse, names an id that is not a skeleton node, or sends a packet along a missing edge.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const hub = process.argv[2];
if (!hub) {
  console.error('usage: node learn-with-me-patterns.mjs <hubDir>');
  process.exit(2);
}
const { parseScene } = await import(pathToFileURL(join(hub, 'src/lib/scene/schema.mjs')).href);
const dir = join(dirname(fileURLToPath(import.meta.url)), '../skills/learn-with-me/references/patterns');

const fence = (md, lang, mustContain) =>
  [...md.matchAll(new RegExp('```' + lang + '\\n([\\s\\S]*?)```', 'g'))]
    .map((m) => m[1])
    .find((body) => !mustContain || body.includes(mustContain));

// Mermaid skeleton: remove shape text such as [Label], ([Label]), [(Label)], [[Label]], then read ids and edges.
function graph(mermaid) {
  const nodes = new Set();
  const edges = new Set();
  for (const raw of mermaid.split('\n').slice(1)) {
    const line = raw.replace(/(\(\[|\[\(|\[\[|\{\{|\[|\()[^\]\)\}]*(\]\)|\)\]|\]\]|\}\}|\]|\))/g, '').trim();
    const m = line.match(/^([\w-]+)\s*-->(?:\|[^|]*\|)?\s*([\w-]+)$/);
    if (m) {
      nodes.add(m[1]);
      nodes.add(m[2]);
      edges.add(`${m[1]}>${m[2]}`);
    } else if (/^[\w-]+$/.test(line)) nodes.add(line);
  }
  return { nodes, edges };
}

const NODE_FIELDS = { state: ['node'], gauge: ['node'], bubble: ['on'], shake: ['on'], glow: ['on'], appear: ['on'], vanish: ['on'], spawn: ['from', 'to'] };

function walk(items, visit) {
  for (const item of items || []) {
    if ('when' in item) {
      walk(item.then, visit);
      walk(item.else, visit);
    } else visit(Object.keys(item)[0], Object.values(item)[0] || {});
  }
}

let failed = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
  const md = readFileSync(join(dir, file), 'utf8');
  const problems = [];
  const mermaid = fence(md, 'mermaid');
  const yaml = fence(md, 'yaml', 'timeline:');
  if (!mermaid || !yaml) problems.push('missing mermaid skeleton or scene block');
  else {
    const { nodes, edges } = graph(mermaid);
    const { scene, errors } = parseScene(yaml);
    problems.push(...errors);
    walk(scene?.timeline, (kind, body) => {
      if (kind === 'packet' && !edges.has(`${body.from}>${body.to}`)) problems.push(`packet ${body.from} -> ${body.to} is not a skeleton edge`);
      for (const field of NODE_FIELDS[kind] || []) {
        if (!nodes.has(body[field])) problems.push(`${kind}.${field} "${body[field]}" is not a skeleton node`);
      }
    });
  }
  if (problems.length) {
    failed += 1;
    console.log(`FAIL pattern ${file}`);
    for (const p of problems) console.log(`  ${p}`);
  } else console.log(`PASS pattern ${file}`);
}
process.exit(failed ? 1 : 0);
