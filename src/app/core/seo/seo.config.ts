export interface RouteSeoData {
  title: string;
  description: string;
  robots?: string;
  ogType?: 'website' | 'article';
  image?: string;
}

export const SEO_DEFAULTS = {
  siteName: '412. Kalazanti Szent József Cserkészcsapat',
  /**
   * Alapértelmezett publikus URL (egyedi domain esetén írd át, pl. https://kalazanti.hu).
   * A robots.txt, sitemap.xml és a postbuild szkript is ezt az alapértelmezést használja.
   */
  siteUrl: 'https://kalazanti.hu',
  defaultImage: '/img/hero.jpg',
  locale: 'hu_HU',
  defaultRobots: 'noindex, nofollow',
  defaultTitle: '412. Kalazanti Szent József Cserkészcsapat | Mátyásföld',
  defaultDescription:
    'A 412. sz. Kalazanti Szent József Cserkészcsapat hivatalos oldala. 1989 óta nevelünk fiatalokat közösségben, természetben és játékkal Budapest XVI. kerületében, Mátyásföldön.',
} as const;
