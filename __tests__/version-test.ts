import { isVersionNewer } from '@/utils/version';

describe('isVersionNewer', () => {
  it('detects a newer patch, minor, or major version', () => {
    expect(isVersionNewer('1.0.1', '1.0.0')).toBe(true);
    expect(isVersionNewer('1.2.0', '1.1.9')).toBe(true);
    expect(isVersionNewer('2.0.0', '1.99.99')).toBe(true);
  });

  it('accepts release tags with a v prefix', () => {
    expect(isVersionNewer('v1.1.0', '1.0.9')).toBe(true);
  });

  it('does not report the same or an older version as an update', () => {
    expect(isVersionNewer('1.0.0', '1.0.0')).toBe(false);
    expect(isVersionNewer('0.9.9', '1.0.0')).toBe(false);
  });

  it('rejects malformed versions', () => {
    expect(isVersionNewer('latest', '1.0.0')).toBe(false);
  });
});
