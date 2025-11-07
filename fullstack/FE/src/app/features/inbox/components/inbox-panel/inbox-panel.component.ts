import { Component, OnInit, inject, ChangeDetectionStrategy, ChangeDetectorRef, DestroyRef, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { InboxStore } from '../../inbox.store';
import { PrescriptionRequestsApiService } from '../../../../core/services/api/prescription-requests-api.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { InboxItemComponent } from '../inbox-item/inbox-item.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { InboxItemDialogComponent } from '../inbox-item-dialog/inbox-item-dialog.component';
import { PrescriptionRequest, PrescriptionRequestType } from '../../../../core/models/prescription-request.model';
import { exportToJson, exportToCsv } from '../../../../core/utils/data-export.util';

@Component({
  selector: 'app-inbox-panel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    InboxItemComponent,
    EmptyStateComponent,
  ],
  templateUrl: './inbox-panel.component.html',
  styleUrl: './inbox-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxPanelComponent implements OnInit {
  private prescriptionRequestsApiService = inject(PrescriptionRequestsApiService);
  private notificationService = inject(NotificationService);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);
  private cdr = inject(ChangeDetectorRef);
  store = inject(InboxStore);

  private searchSubject = new Subject<string>();

  searchInput = model('');
  filterType = model<PrescriptionRequestType | 'all'>('all');

  filterOptions: Array<{ value: PrescriptionRequestType | 'all'; label: string }> = [
    { value: 'all', label: 'All Types' },
    { value: 'labReport', label: 'Lab Reports' },
    { value: 'renewal', label: 'Renewals' },
    { value: 'freeText', label: 'Free Text' },
  ];

  ngOnInit(): void {
    this.setupSearchDebounce();
    this.loadRequests();
  }

  private setupSearchDebounce(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((term: string) => {
        this.searchInput.set(term);
        this.store.setSearchTerm(term);
        this.cdr.markForCheck();
      });
  }

  loadRequests(): void {
    this.store.setLoading(true);
    this.prescriptionRequestsApiService.getRequests(1, 50).subscribe({
      next: (response) => {
        this.store.setRequests(response.items, response.total);
        this.searchInput.set(this.store.searchTerm());
        this.filterType.set(this.store.filterType());
        if (response.items.length === 0) {
          this.notificationService.info('No requests yet');
        } else {
          this.notificationService.info('Inbox synced');
        }
      },
      error: () => {
        this.store.setError('Failed to load requests');
      },
    });
  }

  onRetry(): void {
    this.store.reload();
    this.loadRequests();
  }

  onSearchChange(): void {
    const currentValue = this.searchInput();
    this.searchSubject.next(currentValue);
    this.store.setSearchTerm(currentValue);
    this.cdr.markForCheck();
  }

  onFilterChange(): void {
    this.store.setFilterType(this.filterType());
  }

  onItemClick(request: PrescriptionRequest): void {
    const dialogRef = this.dialog.open(InboxItemDialogComponent, {
      width: '400px',
      maxWidth: '90vw',
      data: request,
      disableClose: false,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'refresh') {
        this.loadRequests();
      }
    });
  }

  onSelectAll(): void {
    if (this.isAllSelected()) {
      this.store.deselectAll();
    } else {
      this.store.selectAll();
    }
  }

  isAllSelected(): boolean {
    const filtered = this.store.filteredRequests();
    const selected = this.store.selectedIds();
    return filtered.length > 0 && filtered.every((req) => selected.has(req.id));
  }

  onArchiveSelected(): void {
    const archived = this.store.archiveSelected();
    this.notificationService.success(`${archived.length} request(s) archived`);
  }

  onExportJson(): void {
    const selected = this.store.exportSelected();
    if (selected.length === 0) {
      this.notificationService.warn('No requests selected');
      return;
    }
    exportToJson(selected, `inbox-export-${Date.now()}.json`);
    this.notificationService.success(`Exported ${selected.length} request(s) as JSON`);
  }

  onExportCsv(): void {
    const selected = this.store.exportSelected();
    if (selected.length === 0) {
      this.notificationService.warn('No requests selected');
      return;
    }
    exportToCsv(selected, `inbox-export-${Date.now()}.csv`);
    this.notificationService.success(`Exported ${selected.length} request(s) as CSV`);
  }
}

