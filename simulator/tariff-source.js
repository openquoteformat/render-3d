// Demo producer, part 1: where a tariff comes from (bundled examples, a file, a dropped package folder).
// Everything is client-side. Not used by the simulator core.

import { loadTariff } from '@openquoteformat/reader/browser';

/** Example tariffs of the specification repository (fictitious), served next to this one. */
export const BUNDLED = [
  { id: 'window', label: 'Windows with roller shutter', url: '../../spec/examples/window/tariff.json' },
  { id: 'entrance-door', label: 'Entrance doors', url: '../../spec/examples/entrance-door/tariff.json' },
  { id: 'pergola', label: 'Pergolas and screens', url: '../../spec/examples/pergola/tariff.json' },
  { id: 'roller-shutter', label: 'Roller shutters', url: '../../spec/examples/roller-shutter/tariff.json' },
];

/** Loads a tariff document from a URL. */
export async function tariffFromUrl(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return loadTariff(await res.json());
}

/**
 * Loads a tariff from files: one `tariff.json`, or a whole package folder (several files; the file that
 * ends with `tariff.json` is the root and the `include` paths are resolved among the other files).
 * The package manifest hashes are not checked in the browser.
 * @param {File[]} files
 */
export async function tariffFromFiles(files) {
  const list = [...files].filter((f) => f.name.endsWith('.json'));
  const root = list.find((f) => f.name === 'tariff.json') ?? (list.length === 1 ? list[0] : null);
  if (!root) throw new Error('Drop a tariff.json file, or a package folder that contains one.');
  // Relative path of a file inside the package folder ("blocks/a.json"), without the folder name itself.
  const rel = (f) => (f.webkitRelativePath || f._rel || f.name).split('/').slice(1).join('/') || f.name;
  const texts = new Map();
  for (const f of list) texts.set(rel(f), await f.text());
  const rootDoc = JSON.parse(await root.text());
  return loadTariff(rootDoc, {
    readInclude: (path) => {
      const t = texts.get(path.replace(/^\.\//, ''));
      if (t === undefined) throw new Error(`included file "${path}" was not provided`);
      return JSON.parse(t);
    },
  });
}

/** Files from a drop event, walking dropped folders (webkit entries). Resolves to File[] with a `_rel` path. */
export async function filesFromDrop(dt) {
  const out = [];
  const walk = async (entry, prefix) => {
    if (entry.isFile) {
      const f = await new Promise((ok, ko) => entry.file(ok, ko));
      f._rel = `${prefix}${entry.name}`;
      out.push(f);
    } else if (entry.isDirectory) {
      const reader = entry.createReader();
      let batch;
      do {
        batch = await new Promise((ok, ko) => reader.readEntries(ok, ko));
        for (const e of batch) await walk(e, `${prefix}${entry.name}/`);
      } while (batch.length);
    }
  };
  const entries = [...dt.items].map((i) => i.webkitGetAsEntry?.()).filter(Boolean);
  if (entries.length) for (const e of entries) await walk(e, '');
  else out.push(...dt.files);
  return out;
}
