/* ══════════════════════════════════════════════════════
   config.js — konfigurimi dhe konstantet e faqes
   Ndrysho vetëm këtu për datën, emrin ose ngjyrat.
   ══════════════════════════════════════════════════════ */

const BIRTHDAY = { month: 11, day: 27 }; // ⬅️ data e ditëlindjes (muaj, ditë)
const NAME = 'Vilson';

const THEME_COLORS = ['#4cc9f0', '#ffd166', '#f72585', '#8bf5a0', '#9b5de5'];
const CONFETTI_COLORS = [...THEME_COLORS, '#ffffff'];

const MAX_BALLOONS = 6;
const STORAGE_KEY = 'vilsonPopCount';

const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
