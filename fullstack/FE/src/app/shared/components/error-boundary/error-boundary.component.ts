import { Component, ChangeDetectionStrategy, ErrorHandler, Injectable } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-boundary',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (hasError) {
      <div class="error-boundary">
        <div class="error-boundary__content">
          <h2 class="error-boundary__title">Something went wrong</h2>
          <p class="error-boundary__message">
            {{ errorMessage || 'An unexpected error occurred' }}
          </p>
          <button
            class="btn btn-primary"
            (click)="handleReset()"
            type="button"
          >
            Try Again
          </button>
        </div>
      </div>
    } @else {
      <ng-content></ng-content>
    }
  `,
  styles: [
    `
      .error-boundary {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 400px;
        padding: 2rem;
      }

      .error-boundary__content {
        text-align: center;
        max-width: 500px;
      }

      .error-boundary__title {
        color: #d32f2f;
        margin-bottom: 1rem;
      }

      .error-boundary__message {
        color: #666;
        margin-bottom: 1.5rem;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorBoundaryComponent {
  hasError = false;
  errorMessage: string | null = null;

  handleReset(): void {
    this.hasError = false;
    this.errorMessage = null;
    window.location.reload();
  }

  setError(error: Error | string): void {
    this.hasError = true;
    this.errorMessage = error instanceof Error ? error.message : error;
  }
}

@Injectable({ providedIn: 'root' })
export class GlobalErrorHandler implements ErrorHandler {
  private errorBoundary: ErrorBoundaryComponent | null = null;

  setErrorBoundary(boundary: ErrorBoundaryComponent): void {
    this.errorBoundary = boundary;
  }

  handleError(error: Error): void {
    if (this.errorBoundary) {
      this.errorBoundary.setError(error);
    } else {
      console.error('Unhandled error:', error);
    }
  }
}

