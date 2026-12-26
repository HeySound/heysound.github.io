// Usage: node scripts/catalog.mjs v1.4.1 path/to/docs/SUPPORTED_DEVICES.md
import { readFileSync, writeFileSync } from 'node:fs';

const [tag, input] = process.argv.slice(2);
if (!/^v\d+\.\d+(\.\d+)?$/.test(tag) || !input) throw Error('Expected a stable release tag and a device list.');
const groups = {};
let section;
for (const line of readFileSync(input, 'utf8').split(/\r?\n/)) {
  if (line.startsWith('## ')) {
    section = line.slice(3).trim();
    if (Object.hasOwn(groups, section)) throw Error('Repeated heading: ' + section);
    groups[section] = [];
  }
  if (!line.startsWith('- ')) continue;
  const label = line.slice(2).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
  if (!section || !label || label.includes('](')) throw Error('Check model entry: ' + line);
  groups[section].push(label);
}
if (!section || Object.values(groups).some(group => !group.length)) throw Error('Missing model data.');
const data = Object.entries(groups).map(([brand, rows]) =>
  '  ' + JSON.stringify(brand) + ': [\n    ' + rows.map(name => JSON.stringify(name)).join(',\n    ') + '\n  ]'
);
const source = 'https://github.com/abaichuan1017/HeyBuds/blob/' + tag + '/docs/SUPPORTED_DEVICES.md';
writeFileSync(new URL('../catalog.js', import.meta.url), '// Generated from ' + source + '\n' +
  'const budsVersion = ' + JSON.stringify(tag.slice(1)) + ';\nconst budsCatalog = {\n' + data.join(',\n') + '\n};\n');
console.log(Object.values(groups).flat().length, 'models in', data.length, 'groups');
