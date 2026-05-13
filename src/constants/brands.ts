import type { TvBrand } from '../types';

export const TV_BRANDS: TvBrand[] = [
  { id: 'samsung', name: 'Samsung', category: 'TV', protocol: 'SAMSUNG' },
  { id: 'lg', name: 'LG', category: 'TV', protocol: 'NEC' },
  { id: 'sony', name: 'Sony', category: 'TV', protocol: 'SONY' },
  { id: 'tcl', name: 'TCL', category: 'TV', protocol: 'NEC' },
  { id: 'philips', name: 'Philips', category: 'TV', protocol: 'NEC' },
  { id: 'hisense', name: 'Hisense', category: 'TV', protocol: 'NEC' },
  { id: 'sharp', name: 'Sharp', category: 'TV', protocol: 'NEC' },
  { id: 'panasonic', name: 'Panasonic', category: 'TV', protocol: 'NEC' },
  { id: 'toshiba', name: 'Toshiba', category: 'TV', protocol: 'NEC' },
  { id: 'xiaomi', name: 'Xiaomi', category: 'TV', protocol: 'NEC' },
];

export const DECODER_BRANDS: TvBrand[] = [
  { id: 'canal', name: 'Canal+', category: 'DECODER', protocol: 'NEC' },
  { id: 'canalsat', name: 'CanalSat', category: 'DECODER', protocol: 'NEC' },
  { id: 'sfr', name: 'SFR Box', category: 'BOX', protocol: 'NEC' },
  { id: 'orange', name: 'Orange', category: 'BOX', protocol: 'NEC' },
  { id: 'free', name: 'Free', category: 'BOX', protocol: 'NEC' },
  { id: 'bbox', name: 'Bbox', category: 'BOX', protocol: 'NEC' },
];

export const AC_BRANDS: TvBrand[] = [
  { id: 'daikin', name: 'Daikin', category: 'AC', protocol: 'NEC' },
  { id: 'mitsubishi', name: 'Mitsubishi', category: 'AC', protocol: 'NEC' },
  { id: 'samsung_ac', name: 'Samsung AC', category: 'AC', protocol: 'SAMSUNG' },
  { id: 'lg_ac', name: 'LG AC', category: 'AC', protocol: 'NEC' },
  { id: 'panasonic_ac', name: 'Panasonic AC', category: 'AC', protocol: 'NEC' },
  { id: 'toshiba_ac', name: 'Toshiba AC', category: 'AC', protocol: 'NEC' },
];

export const ALL_BRANDS = [...TV_BRANDS, ...DECODER_BRANDS, ...AC_BRANDS];
