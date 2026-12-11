import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './core/navigation/menu';
import { Footer } from './core/navigation/footer';
import { SeoService } from './core/seo/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly seoService = inject(SeoService);
  protected readonly title = signal('kalazanti-website');

  ngOnInit(): void {
    this.seoService.init();
  }
}
