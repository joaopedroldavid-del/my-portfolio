import { UiIcon } from './ui-icon';

export interface Logo {
  src: string;
  width: number;
  height: number;
}

export type BrandMark = UiIcon | Logo;

export const CASSOL_LOGO: Logo = { src: '/img/logos/cassol.webp', width: 168, height: 168 };
export const ITA_LOGO: Logo = { src: '/img/logos/ita-calcados.webp', width: 168, height: 168 };
export const VETTO_LOGO: Logo = { src: '/img/logos/vetto-ai.webp', width: 168, height: 168 };
