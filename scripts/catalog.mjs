// Usage: node scripts/catalog.mjs v2.0 modern.md classic-v1.0 classic.md
import { readFileSync, writeFileSync } from 'node:fs';

function snapshot(tag, input, classic) {
  const prefix = classic ? 'classic-v' : 'v';
  if (!tag?.startsWith(prefix) || !/^\d+\.\d+(\.\d+)?$/.test(tag.slice(prefix.length)) || !input) {
    throw Error('Expected a stable ' + prefix + ' release tag and a device list.');
  }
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
  console.log(tag, Object.values(groups).flat().length, 'entries in', Object.keys(groups).length, 'groups');
  const name = classic ? 'classic' : 'buds';
  const source = 'https://github.com/HeySound/HeyBuds/blob/' + tag + '/docs/SUPPORTED_DEVICES.md';
  return '// Generated from ' + source + '\n' +
    'const ' + name + 'Version = ' + JSON.stringify(tag.slice(prefix.length)) + ';\n' +
    'const ' + name + 'Catalog = ' + JSON.stringify(groups, null, 2) + ';\n';
}

const [buds, modernList, classic, classicList] = process.argv.slice(2);
writeFileSync(new URL('../catalog.js', import.meta.url),
  snapshot(buds, modernList, false) + '\n' + snapshot(classic, classicList, true));
