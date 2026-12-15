/**
 * The whole navigation model: a state machine, no navigation library.
 * Forward moves push, system Back returns, Back on Menu closes the app and
 * the loader is never on the back stack.
 */
export type Screen = 'loader' | 'menu' | 'game' | 'gameover' | 'howto';

export type Route = 'play' | 'howto' | 'menu' | 'again';

export function nextScreen(current: Screen, route: Route): Screen {
  if (route === 'menu') {
    return 'menu';
  }
  if (route === 'howto') {
    return current === 'howto' ? 'menu' : 'howto';
  }
  if (route === 'again') {
    return 'game';
  }
  return current === 'menu' ? 'game' : current;
}

/** null means "let Android close the app". */
export function backTarget(current: Screen): Screen | null {
  if (current === 'game' || current === 'gameover' || current === 'howto') {
    return 'menu';
  }
  return null;
}

export function isGameplayScreen(current: Screen): boolean {
  return current === 'game';
}
