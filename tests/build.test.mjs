import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { unzipSync } from 'fflate';

test('Build creates a complete S3 archive without a system zip command', t => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), '新年 build-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.toUpperCase() === 'PATH') delete env[key];
  }
  env.PATH = out;
  const result = spawnSync(process.execPath, ['source/scripts/build-event.cjs', out], {
    env, encoding: 'utf8'
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  const entries = unzipSync(fs.readFileSync(path.join(out, '新年集五福-部署包.zip')));
  const web = path.join(out, 'web');
  const files = fs.readdirSync(web, { recursive: true })
    .filter(name => fs.statSync(path.join(web, name)).isFile())
    .map(name => name.split(path.sep).join('/'));
  assert.deepEqual(Object.keys(entries).sort(), files.sort());
  for (const name of ['index.html', 'week1.html', 'assets/motion/motion.css', 'media/logo.webp']) {
    assert.ok(entries[name]?.length, name);
  }
  for (const name of files) {
    assert.ok(fs.readFileSync(path.join(web, name)).equals(entries[name]), name);
  }
});
