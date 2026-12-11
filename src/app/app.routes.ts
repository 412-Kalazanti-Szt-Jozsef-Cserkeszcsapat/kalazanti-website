import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Programok } from './features/programok/programok';
import { Kapcsolat } from './features/kapcsolat/kapcsolat';
import { Hirek } from './features/hirek/components/hirek/hirek';
import { HirReszletek } from './features/hirek/components/hir-reszletek/hir-reszletek';
import { Tamogatas } from './features/tamogatas/tamogatas';
import { NotFound } from './features/not-found/not-found';
import { RouteSeoData } from './core/seo/seo.config';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: '412. Kalazanti Szent József Cserkészcsapat | Mátyásföld',
    data: {
      seo: {
        description:
          'A 412. sz. Kalazanti Szent József Cserkészcsapat hivatalos weboldala. 1989 óta nevelünk fiatalokat közösségben, természetben és játékkal Budapest XVI. kerületében, Mátyásföldön.',
      } satisfies Partial<RouteSeoData>,
    },
  },
  {
    path: 'programok',
    component: Programok,
    title: 'Programok és Csapatnaptár | 412. Kalazanti Cserkészcsapat',
    data: {
      seo: {
        description:
          'Tekintsd meg a 412. Kalazanti Szent József Cserkészcsapat aktuális programjait, portyáit, rajprogramjait és csapatnaptárát!',
      } satisfies Partial<RouteSeoData>,
    },
  },
  {
    path: 'hirek',
    component: Hirek,
    title: 'Hírek és Beszámolók | 412. Kalazanti Cserkészcsapat',
    data: {
      seo: {
        description:
          'Legfrissebb hírek, tábori beszámolók, krónikák és felhívások a 412. Kalazanti Szent József Cserkészcsapat életéből.',
      } satisfies Partial<RouteSeoData>,
    },
  },
  {
    path: 'hirek/:url',
    component: HirReszletek,
    title: 'Hír | 412. Kalazanti Cserkészcsapat',
    data: {
      seo: {
        ogType: 'article',
        description:
          'Olvasd el a 412. Kalazanti Szent József Cserkészcsapat legújabb beszámolóját és közösségi híreit!',
      } satisfies Partial<RouteSeoData>,
    },
  },
  {
    path: 'kapcsolat',
    component: Kapcsolat,
    title: 'Kapcsolat és Elérhetőségek | 412. Kalazanti Cserkészcsapat',
    data: {
      seo: {
        description:
          'Lépj kapcsolatba a 412. Kalazanti Szent József Cserkészcsapattal! Székhely: 1165 Budapest, Pilóta utca 27., e-mail: 412@cserkesz.hu.',
      } satisfies Partial<RouteSeoData>,
    },
  },
  {
    path: 'tamogatas',
    component: Tamogatas,
    title: 'Támogatás és Adományozás | 412. Kalazanti Cserkészcsapat',
    data: {
      seo: {
        description:
          'Támogasd a 412. Kalazanti Szent József Cserkészcsapatot és alapítványát online adománnyal vagy adód 1%-ával!',
      } satisfies Partial<RouteSeoData>,
    },
  },
  {
    path: 'adomany',
    redirectTo: 'tamogatas',
    pathMatch: 'full',
  },
  {
    path: 'rolunk',
    component: About,
    title: 'Rólunk | 412. Kalazanti Szent József Cserkészcsapat',
    data: {
      seo: {
        description:
          'Ismerd meg a 412. Kalazanti Szent József Cserkészcsapat történetét, közösségét és hagyományait 1989 óta Mátyásföldön.',
      } satisfies Partial<RouteSeoData>,
    },
  },
  // A '**' (NotFound) MINDIG a legvégén (utolsóként, legalul) kell legyen!
  {
    path: '**',
    component: NotFound,
    title: '404 – Az oldal nem található | 412. Kalazanti Cserkészcsapat',
    data: {
      seo: {
        robots: 'noindex, nofollow',
        description: 'A keresett oldal nem található a 412. Kalazanti Szent József Cserkészcsapat weboldalán.',
      } satisfies Partial<RouteSeoData>,
    },
  },
];