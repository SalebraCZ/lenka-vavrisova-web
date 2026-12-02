import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { read } from './helpers.js';

const SRC = 'src="/blog/techmeetup-ostrava.jpg"';

// Úvod ukazuje jen 4 nejnovější články, proto se obrázek na úvodu nekontroluje.
test('obrázek článku je v článku i na blogu', () => {
  for (const page of ['_site/blog/kdyz-ai-prestane-zrychlovat-praci/index.html', '_site/blog/index.html']) {
    assert.ok(read(page).includes(SRC), page);
  }
});

test('obrázek článku je malý a bez metadat', () => {
  const buf = fs.readFileSync('_site/blog/techmeetup-ostrava.jpg');
  assert.ok(buf.length < 250 * 1024, `${buf.length} B`);
  assert.ok(!buf.includes(Buffer.from('Exif')), 'soubor nese EXIF');
});
