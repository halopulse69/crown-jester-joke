/**
 * The fixed Codex asset contract. Only these names ever exist on disk.
 */
export const assets = {
  bgGame: require('../../assets/bg_game.png'),
  logo: require('../../assets/logo.png'),
  iconHome: require('../../assets/icon_home.png'),
  iconPause: require('../../assets/icon_pause.png'),
  buttonRect: require('../../assets/button_rect.png'),
  buttonRound: require('../../assets/button_round.png'),
};

/** sprite_1..sprite_5 — interchangeable relic faces, always drawn with `contain`. */
export const relicSprites = [
  require('../../assets/sprite_1.png'),
  require('../../assets/sprite_2.png'),
  require('../../assets/sprite_3.png'),
  require('../../assets/sprite_4.png'),
  require('../../assets/sprite_5.png'),
];

/** The jester forgery always wears the bell-cap face. */
export const FORGERY_SPRITE_INDEX = 4;

export default assets;
