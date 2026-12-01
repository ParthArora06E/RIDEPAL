import { SITE_INFO } from '@/config/site';

export const BRAND = SITE_INFO;

export const PALETTE = {
  ivory: '#F6F1E7',
  ivoryDeep: '#EDE4D3',
  forest: '#14301F',
  forestDark: '#0D2115',
  brass: '#B08D57',
  brassHover: '#967440',
  stoneGrey: '#68706A',
  stoneLight: '#9BA19B',
  white: '#FFFFFF',
} as const;

export const Z_INDEX = {
  background: 0,
  media: 10,
  overlay: 20,
  content: 30,
  nav: 40,
  floating: 45,
  modal: 60,
  preloader: 70,
  cursor: 90,
} as const;
