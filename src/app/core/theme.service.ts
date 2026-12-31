import { Injectable, effect, signal } from '@angular/core';

const KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly system = matchMedia('(prefers-color-scheme: dark)');
  private readonly state = signal(this.initial());
  readonly dark = this.state.asReadonly();

  constructor() {
    effect(() => {
      document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light';
    });
    // Sigue al sistema mientras el usuario no haya elegido un tema.
    this.system.addEventListener('change', (e) => {
      if (!this.saved()) this.state.set(e.matches);
    });
  }

  toggle() {
    this.state.update((dark) => !dark);
    try { localStorage.setItem(KEY, this.dark() ? 'dark' : 'light'); } catch {}
  }

  private initial() {
    const saved = this.saved();
    return saved ? saved === 'dark' : this.system.matches;
  }

  private saved(): string | null {
    try { return localStorage.getItem(KEY); } catch { return null; }
  }
}
