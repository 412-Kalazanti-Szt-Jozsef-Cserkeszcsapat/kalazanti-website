import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let titleService: Title;
  let metaService: Meta;
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });

    service = TestBed.inject(SeoService);
    titleService = TestBed.inject(Title);
    metaService = TestBed.inject(Meta);
    doc = TestBed.inject(DOCUMENT);
  });

  it('updates title, description, canonical, and Open Graph tags', () => {
    service.updateSeo(
      {
        title: 'Programok | 412. Kalazanti',
        description: 'Csapatprogramok és naptár',
        robots: 'index, follow',
      },
      '/programok'
    );

    expect(titleService.getTitle()).toBe('Programok | 412. Kalazanti');
    expect(metaService.getTag('name="description"')?.content).toBe('Csapatprogramok és naptár');
    expect(metaService.getTag('name="robots"')?.content).toBe('index, follow');
    expect(metaService.getTag('property="og:title"')?.content).toBe('Programok | 412. Kalazanti');
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toContain('/programok');
  });

  it('updates article metadata and JSON-LD for blog posts', () => {
    service.updateArticleSeo(
      {
        title: 'Nyári Nagytábor',
        url: 'nyari-nagytabor',
        content: '<p>Beszámoló a nyári táborról.</p>',
        summary: 'Beszámoló a nyári táborról.',
        created_at: '2026-07-15T10:00:00Z',
        created_by: { first_name: 'János', last_name: 'Kovács' },
      },
      '/hirek/nyari-nagytabor'
    );

    expect(titleService.getTitle()).toContain('Nyári Nagytábor');
    expect(metaService.getTag('property="og:type"')?.content).toBe('article');
    const jsonLd = doc.getElementById('seo-article-jsonld');
    expect(jsonLd?.textContent).toContain('Nyári Nagytábor');
    expect(jsonLd?.textContent).toContain('Kovács János');
  });
});
