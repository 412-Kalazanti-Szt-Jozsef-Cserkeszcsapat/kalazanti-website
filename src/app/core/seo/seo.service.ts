import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { BlogPost } from '../../features/hirek/models/blog-post.model';
import { RouteSeoData, SEO_DEFAULTS } from './seo.config';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  private initialized = false;
  private readonly articleJsonLdId = 'seo-article-jsonld';

  init(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;

    this.applyFromRoute(this.router.routerState.snapshot.root, this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.applyFromRoute(
          this.router.routerState.snapshot.root,
          event.urlAfterRedirects || event.url
        );
      });
  }

  updateSeo(data: Partial<RouteSeoData>, path?: string): void {
    const resolvedTitle = data.title ?? SEO_DEFAULTS.defaultTitle;
    const resolvedDescription = data.description ?? SEO_DEFAULTS.defaultDescription;
    const resolvedRobots = data.robots ?? SEO_DEFAULTS.defaultRobots;
    const resolvedOgType = data.ogType ?? 'website';
    const canonicalUrl = this.buildAbsoluteUrl(path ?? this.router.url);
    const imageUrl = this.buildAbsoluteUrl(data.image ?? SEO_DEFAULTS.defaultImage);

    this.title.setTitle(resolvedTitle);
    this.meta.updateTag({ name: 'description', content: resolvedDescription });
    this.meta.updateTag({ name: 'robots', content: resolvedRobots });

    this.meta.updateTag({ property: 'og:type', content: resolvedOgType });
    this.meta.updateTag({ property: 'og:locale', content: SEO_DEFAULTS.locale });
    this.meta.updateTag({ property: 'og:site_name', content: SEO_DEFAULTS.siteName });
    this.meta.updateTag({ property: 'og:title', content: resolvedTitle });
    this.meta.updateTag({ property: 'og:description', content: resolvedDescription });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: resolvedTitle });
    this.meta.updateTag({ name: 'twitter:description', content: resolvedDescription });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });

    this.setCanonicalLink(canonicalUrl);
  }

  updateArticleSeo(post: BlogPost, path?: string): void {
    const rawDescription =
      post.summary || post.lead || post.excerpt || this.stripHtml(post.content || '');
    const description =
      rawDescription.length > 160
        ? `${rawDescription.slice(0, 157).trim()}...`
        : rawDescription || SEO_DEFAULTS.defaultDescription;

    const image = post.thumbnailImage || SEO_DEFAULTS.defaultImage;
    const title = `${post.title} | ${SEO_DEFAULTS.siteName}`;

    this.updateSeo(
      {
        title,
        description,
        ogType: 'article',
        image,
      },
      path
    );

    const canonicalUrl = this.buildAbsoluteUrl(path ?? this.router.url);
    const authorName = post.created_by
      ? `${post.created_by.last_name ?? ''} ${post.created_by.first_name ?? ''}`.trim()
      : post.authorName || post.author || SEO_DEFAULTS.siteName;

    this.setArticleJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description,
      image: [this.buildAbsoluteUrl(image)],
      datePublished: post.created_at ?? post.publishedDate ?? post.date,
      author: {
        '@type': 'Person',
        name: authorName || SEO_DEFAULTS.siteName,
      },
      publisher: {
        '@type': 'Organization',
        name: SEO_DEFAULTS.siteName,
        logo: {
          '@type': 'ImageObject',
          url: this.buildAbsoluteUrl('/logo-transparent.png'),
        },
      },
      mainEntityOfPage: canonicalUrl,
    });
  }

  private applyFromRoute(root: ActivatedRouteSnapshot, url: string): void {
    let deepest = root;
    while (deepest.firstChild) {
      deepest = deepest.firstChild;
    }

    this.removeArticleJsonLd();

    const seoData = (deepest.data['seo'] as Partial<RouteSeoData> | undefined) ?? {};
    const routeTitle = deepest.title ?? seoData.title ?? SEO_DEFAULTS.defaultTitle;

    this.updateSeo(
      {
        ...seoData,
        title: routeTitle,
      },
      url
    );
  }

  private setCanonicalLink(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setArticleJsonLd(payload: Record<string, unknown>): void {
    let script = this.document.getElementById(this.articleJsonLdId) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = this.articleJsonLdId;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload);
  }

  private removeArticleJsonLd(): void {
    const existing = this.document.getElementById(this.articleJsonLdId);
    if (existing) {
      existing.remove();
    }
  }

  private buildAbsoluteUrl(pathOrUrl: string): string {
    if (/^https?:\/\//i.test(pathOrUrl)) {
      return pathOrUrl;
    }

    const cleanPath = pathOrUrl.split('#')[0].split('?')[0];
    const normalizedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;

    const origin =
      this.document?.location?.origin && this.document.location.origin !== 'null'
        ? this.document.location.origin
        : SEO_DEFAULTS.siteUrl.replace(/\/+$/, '');

    return normalizedPath === '/' ? `${origin}/` : `${origin}${normalizedPath}`;
  }

  private stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
}
