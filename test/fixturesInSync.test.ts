import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const CONTRACT = new URL('../../../contract/fixtures/', import.meta.url);
const LOCAL = new URL('./fixtures/', import.meta.url);

const names = (dir: URL) => readdirSync(dir).filter((name) => name.endsWith('.json')).sort();

describe.skipIf(!existsSync(CONTRACT))('local fixtures', () => {
  it('match the contract snapshot', () => {
    expect(names(LOCAL)).toEqual(names(CONTRACT));
    for (const name of names(CONTRACT)) {
      expect(readFileSync(new URL(name, LOCAL), 'utf8'), `${name} differs from the contract fixture`).toBe(
        readFileSync(new URL(name, CONTRACT), 'utf8'),
      );
    }
  });
});
