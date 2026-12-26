import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';

const outfile = path.join(os.tmpdir(), `earth-physics-tests-${process.pid}.mjs`);

try {
  await build({
    entryPoints: ['tests/physics.test.ts'],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile
  });
  execFileSync(process.execPath, [outfile], { stdio: 'inherit' });
} finally {
  if (fs.existsSync(outfile)) {
    fs.unlinkSync(outfile);
  }
}
