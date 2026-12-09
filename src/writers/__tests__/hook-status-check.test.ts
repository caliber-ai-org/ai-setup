import { describe, it, expect, vi } from 'vitest';

vi.mock('child_process', () => ({
  execSync: vi.fn(() => ''),
}));

const GIT_PATH_CHECK = 'grep -q caliber "$(git rev-parse --git-path hooks/pre-commit)"';

// Every generated "is the hook installed?" check must ask git for the hook path:
// a fixed .git/hooks/pre-commit misses core.hooksPath and linked worktrees (#261).
describe('generated hook-status checks', () => {
  it('pre-commit managed block', async () => {
    const { appendPreCommitBlock } = await import('../pre-commit-block.js');
    const block = appendPreCommitBlock('');
    expect(block).toContain(GIT_PATH_CHECK);
    expect(block).not.toContain('.git/hooks/pre-commit');
  });

  it('Cursor pre-commit rule', async () => {
    const { getCursorPreCommitRule } = await import('../pre-commit-block.js');
    const { content } = getCursorPreCommitRule();
    expect(content).toContain(GIT_PATH_CHECK);
    expect(content).not.toContain('.git/hooks/pre-commit');
  });

  it('Cursor setup rule', async () => {
    const { getCursorSetupRule } = await import('../pre-commit-block.js');
    const { content } = getCursorSetupRule();
    expect(content).toContain(GIT_PATH_CHECK);
    expect(content).not.toContain('.git/hooks/pre-commit');
  });

  it('setup-caliber skill', async () => {
    const { SETUP_CALIBER_SKILL } = await import('../../lib/builtin-skills.js');
    expect(SETUP_CALIBER_SKILL.content).toContain(GIT_PATH_CHECK);
    expect(SETUP_CALIBER_SKILL.content).not.toContain('.git/hooks/pre-commit');
  });
});
