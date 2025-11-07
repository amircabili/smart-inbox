import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  log(message: string, ...args: unknown[]): void {
    if (this.isDevelopment()) {
      console.log(`[LOG] ${message}`, ...args);
    }
  }

  error(message: string, error?: unknown): void {
    if (this.isDevelopment()) {
      console.error(`[ERROR] ${message}`, error);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.isDevelopment()) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  }

  isDevelopment(): boolean {
    return !window.location.hostname.includes('production');
  }
}

