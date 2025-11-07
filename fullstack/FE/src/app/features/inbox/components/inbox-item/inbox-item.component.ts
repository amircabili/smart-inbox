import { Component, input, output, inject, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrescriptionRequest } from '../../../../core/models/prescription-request.model';
import { InboxStore } from '../../inbox.store';
import { formatTimestamp } from '../../../../core/utils/time-format.util';
import { getPrescriptionRequestIcon, getPrescriptionRequestFallbackIcon } from '../../../../core/utils/icon.util';

@Component({
  selector: 'app-inbox-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inbox-item.component.html',
  styleUrl: './inbox-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxItemComponent {
  request = input.required<PrescriptionRequest>();
  itemClick = output<PrescriptionRequest>();

  private store = inject(InboxStore);
  private cdr = inject(ChangeDetectorRef);
  showFallback = false;

  get isSelected(): boolean {
    return this.store.selectedIds().has(this.request().id);
  }

  get isRead(): boolean {
    return this.request().isRead;
  }

  getIconPath(): string {
    return getPrescriptionRequestIcon(this.request().type);
  }

  getFormattedTimestamp(): string {
    return formatTimestamp(this.request().timestampIso);
  }

  getFallbackIcon(): string {
    return getPrescriptionRequestFallbackIcon(this.request().type);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    this.showFallback = true;
    this.cdr.markForCheck();
  }

  onCheckboxChange(event: Event): void {
    event.stopPropagation();
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.store.selectRequest(this.request().id);
    } else {
      this.store.deselectRequest(this.request().id);
    }
  }

  onRowClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.closest('input')) {
      return;
    }
    this.itemClick.emit(this.request());
  }
}

