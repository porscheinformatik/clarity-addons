import { getXmasHeroUrl, getXmasLogoUrl } from './xmas-logo';

describe('xmas logos', () => {
  it('returns null outside 1.-24. December', () => {
    expect(getXmasLogoUrl(new Date(2026, 10, 30))).toBeNull();
    expect(getXmasHeroUrl(new Date(2026, 11, 25))).toBeNull();
  });

  it('picks a small logo or a hero image at random during advent', () => {
    const day = new Date(2026, 11, 1);
    expect(getXmasLogoUrl(day, () => 0)).toContain('xmas-hat.png');
    expect(getXmasLogoUrl(day, () => 0.99)).toContain('holiday-ribbon.png');
    expect(getXmasHeroUrl(day, () => 0)).toContain('santa-sm.png');
    expect(getXmasHeroUrl(day, () => 0.99)).toContain('snow-globe-sm.png');
  });
});
