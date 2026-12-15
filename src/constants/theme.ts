/**
 * CASINO_GOLD preset, tuned for the night-museum vault.
 * `name` stays exactly as the preset declares it.
 */
export const theme = {
  name: 'casino-gold',

  colors: {
    bg: {
      primary: '#0B0B0F',
      secondary: '#141418',
      tertiary: '#1C1C24',
      accent: '#1E1A14',
    },
    gold: {
      primary: '#D4AF37',
      light: '#F5D77A',
      dark: '#A67C00',
      shimmer: '#FFE4A0',
    },
    text: {
      primary: '#F7F3E8',
      secondary: '#A89C82',
      accent: '#D4AF37',
      muted: '#8C8270',
    },
    status: {
      win: '#3E9E8C',
      lose: '#C0392B',
      fake: '#D97B4D',
      jackpot: '#FFD700',
    },
    ui: {
      border: '#2A2520',
      brass: 'rgba(212,175,55,0.45)',
      brassSoft: 'rgba(212,175,55,0.22)',
      divider: '#221E18',
      overlay: 'rgba(5,5,7,0.86)',
      glass: 'rgba(28,28,36,0.92)',
    },
  },

  // Plain string[] — a readonly tuple breaks LinearGradient.colors typing.
  gradients: {
    loader: ['rgba(5,5,7,0.94)', 'rgba(11,11,15,0.90)', 'rgba(30,26,20,0.88)'] as string[],
    menuArt: ['rgba(11,11,15,0.25)', 'rgba(11,11,15,0.80)'] as string[],
    menuSheet: ['#1E1A14', '#141418', '#0B0B0F'] as string[],
    game: ['rgba(11,11,15,0.86)', 'rgba(30,26,20,0.74)', 'rgba(11,11,15,0.90)'] as string[],
    result: ['rgba(11,11,15,0.90)', 'rgba(30,26,20,0.80)', 'rgba(11,11,15,0.92)'] as string[],
    notes: ['rgba(20,20,24,0.92)', 'rgba(30,26,20,0.90)', 'rgba(11,11,15,0.94)'] as string[],
    button: ['#F5D77A', '#D4AF37'] as string[],
    buttonDeep: ['#D4AF37', '#A8862A'] as string[],
    plate: ['#1C1C24', '#141418'] as string[],
  },

  typography: {
    hero: { fontSize: 46, fontWeight: '900' as const, letterSpacing: 1 },
    title: { fontSize: 26, fontWeight: '800' as const, letterSpacing: 2 },
    section: { fontSize: 15, fontWeight: '800' as const, letterSpacing: 2 },
    body: { fontSize: 13, fontWeight: '600' as const, letterSpacing: 0.4 },
    caption: { fontSize: 10, fontWeight: '700' as const, letterSpacing: 1.6 },
  },

  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 36, xxl: 56 },

  radius: { sm: 4, md: 8, lg: 14, xl: 18, xxl: 24, pill: 100 },

  shadows: {
    card: {
      shadowColor: '#D4AF37',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.28,
      shadowRadius: 14,
      elevation: 6,
    },
    button: {
      shadowColor: '#D4AF37',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.55,
      shadowRadius: 16,
      elevation: 10,
    },
    sheet: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: -8 },
      shadowOpacity: 0.5,
      shadowRadius: 18,
      elevation: 14,
    },
  },

  animation: {
    spring: { tension: 60, friction: 9 },
    press: { tension: 300, friction: 12 },
    fade: 280,
    action: 260,
  },
};

export type Theme = typeof theme;
export default theme;
