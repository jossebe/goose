import { describe, expect, it } from 'vitest';
import { isProviderAllowed } from '../distribution';

describe('KEYES distribution provider allowlist', () => {
  it('offers SophIA only', () => {
    expect(isProviderAllowed('sophia')).toBe(true);
    expect(isProviderAllowed('openai')).toBe(false);
    expect(isProviderAllowed('custom_sophia')).toBe(false);
  });
});
