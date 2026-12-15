import { backTarget, isGameplayScreen, nextScreen } from '../src/game/routes';

describe('screen routes', () => {
  it('walks loader to menu to game to result and back to menu', () => {
    expect(nextScreen('menu', 'play')).toBe('game');
    expect(nextScreen('gameover', 'again')).toBe('game');
    expect(nextScreen('gameover', 'menu')).toBe('menu');
  });

  it('opens and closes the curator notes from the menu', () => {
    expect(nextScreen('menu', 'howto')).toBe('howto');
    expect(nextScreen('howto', 'howto')).toBe('menu');
    expect(nextScreen('howto', 'menu')).toBe('menu');
  });

  it('sends system back to the menu from every inner screen', () => {
    expect(backTarget('game')).toBe('menu');
    expect(backTarget('gameover')).toBe('menu');
    expect(backTarget('howto')).toBe('menu');
  });

  it('lets android close the app from the menu and never re-enters the loader', () => {
    expect(backTarget('menu')).toBeNull();
    expect(backTarget('loader')).toBeNull();
  });

  it('knows which screen is the gameplay one', () => {
    expect(isGameplayScreen('game')).toBe(true);
    expect(isGameplayScreen('menu')).toBe(false);
  });
});
