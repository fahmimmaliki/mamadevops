function loadInitialBackground(saved?: string) {
  localStorage.clear();
  if (saved !== undefined) {
    localStorage.setItem('app-settings', JSON.stringify({ desktopBackground: saved }));
  }
  let bg = '';
  jest.isolateModules(() => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const reducer = require('../settings').default;
    bg = reducer(undefined, { type: '@@init' }).desktopBackground;
  });
  return bg;
}

describe('settings wallpaper migration', () => {
  it.each([
    ['/images/desktop-bg/butterfly.jpg', '/images/desktop-bg/butterfly.webp'],
    ['/images/desktop-bg/mama-bg.jpeg', '/images/desktop-bg/mama-bg.webp'],
    ['/images/desktop-bg/arch-uwu.png', '/images/desktop-bg/arch-uwu.webp'],
    ['/images/desktop-bg/debian-uwu.webp', '/images/desktop-bg/debian-uwu.webp'],
    ['https://example.com/custom.png', 'https://example.com/custom.png'],
  ])('maps saved %s to %s', (saved, expected) => {
    expect(loadInitialBackground(saved)).toBe(expected);
  });

  it('defaults to the WebP wallpaper', () => {
    expect(loadInitialBackground()).toBe('/images/desktop-bg/mamadevops-bg.webp');
  });
});
