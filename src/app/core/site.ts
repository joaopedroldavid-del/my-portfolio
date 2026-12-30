/**
 * URL pública do site.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Precisa ser absoluta e sem barra ao final. É usada em canonical e
 * nas tags Open Graph — e OG exige URL absoluta: caminho relativo faz o
 * LinkedIn e o WhatsApp não acharem a imagem, e o preview do link cai para
 * texto puro.
 *
 * Se depois você apontar um domínio próprio, muda só aqui.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const SITE_URL = 'https://www.joaopedroldavid.dev';

export const SITE_NAME = 'Portfolio: JoaoPedroLDavid';

/** Tag usada em og:locale (formato com underscore, não hífen). */
export const OG_LOCALE = 'en_US';
