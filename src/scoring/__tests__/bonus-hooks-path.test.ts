import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { execFileSync } from 'child_process';
import { checkBonus } from '../checks/bonus.js';

describe('checkBonus hooks_configured with core.hooksPath', () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'caliber-bonus-hookspath-'));
    execFileSync('git', ['init', '-q'], { cwd: dir });
    mkdirSync(join(dir, '.githooks'));
    writeFileSync(join(dir, '.githooks', 'pre-commit'), '#!/bin/sh\ncaliber refresh\n');
    execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { cwd: dir });
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('finds the caliber hook where git runs it, scored from another cwd', () => {
    const check = checkBonus(dir).find((c) => c.id === 'hooks_configured');
    expect(check?.passed).toBe(true);
  });
});
