const BASE = 'assets/images/xmas/';
const LOGOS = ['xmas-hat.png', 'reindeer-comic.png', 'holiday-ribbon.png'];
const HEROES = ['santa-sm.png', 'reindeer-sm.png', 'snow-globe-sm.png'];

export function isAdvent(date: Date = new Date()): boolean {
  return date.getMonth() === 11 && date.getDate() >= 1 && date.getDate() <= 24;
}

function pick(files: string[], date: Date, random: () => number): string | null {
  return isAdvent(date) ? BASE + files[Math.floor(random() * files.length)] : null;
}

export function getXmasLogoUrl(date: Date = new Date(), random: () => number = Math.random): string | null {
  return pick(LOGOS, date, random);
}

export function getXmasHeroUrl(date: Date = new Date(), random: () => number = Math.random): string | null {
  return pick(HEROES, date, random);
}
