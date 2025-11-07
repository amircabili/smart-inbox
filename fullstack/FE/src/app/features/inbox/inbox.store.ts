import { Injectable, signal, computed, effect } from '@angular/core';
import { PrescriptionRequest, PrescriptionRequestType } from '../../core/models/prescription-request.model';

export interface InboxState {
  loading: boolean;
  error: string | null;
  requests: PrescriptionRequest[];
  total: number;
  searchTerm: string;
  filterType: PrescriptionRequestType | 'all';
  selectedIds: Set<string>;
  archivedRequests: PrescriptionRequest[];
}

@Injectable({ providedIn: 'root' })
export class InboxStore {
  private state = signal<InboxState>({
    loading: false,
    error: null,
    requests: [],
    total: 0,
    searchTerm: '',
    filterType: 'all',
    selectedIds: new Set<string>(),
    archivedRequests: [],
  });

  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly requests = computed(() => this.state().requests);
  readonly total = computed(() => this.state().total);
  readonly searchTerm = computed(() => this.state().searchTerm);
  readonly filterType = computed(() => this.state().filterType);
  readonly selectedIds = computed(() => this.state().selectedIds);
  readonly archivedRequests = computed(() => this.state().archivedRequests);
  readonly isEmpty = computed(() => this.state().requests.length === 0 && !this.state().loading);

  readonly filteredRequests = computed(() => {
    const { requests, searchTerm, filterType } = this.state();
    let filtered = [...requests];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (req) =>
          req.senderName.toLowerCase().includes(term) ||
          req.message.toLowerCase().includes(term)
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter((req) => req.type === filterType);
    }

    return filtered;
  });

  readonly selectedCount = computed(() => this.state().selectedIds.size);
  readonly hasSelection = computed(() => this.state().selectedIds.size > 0);

  constructor() {
    effect(() => {
      const { searchTerm, filterType } = this.state();
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('inbox_searchTerm', searchTerm);
        localStorage.setItem('inbox_filterType', filterType);
      }
    });
  }

  setLoading(loading: boolean): void {
    this.state.update((s) => ({ ...s, loading }));
  }

  setError(error: string | null): void {
    this.state.update((s) => ({ ...s, error, loading: false }));
  }

  setRequests(requests: PrescriptionRequest[], total: number): void {
    this.state.update((s) => ({
      ...s,
      requests,
      total,
      loading: false,
      error: null,
    }));
    this.loadFiltersFromStorage();
  }

  setSearchTerm(term: string): void {
    this.state.update((s) => ({ ...s, searchTerm: term }));
  }

  setFilterType(type: PrescriptionRequestType | 'all'): void {
    this.state.update((s) => ({ ...s, filterType: type }));
  }

  toggleRead(requestId: string): void {
    this.state.update((s) => ({
      ...s,
      requests: s.requests.map((req) =>
        req.id === requestId ? { ...req, isRead: !req.isRead } : req
      ),
    }));
  }

  selectRequest(requestId: string): void {
    this.state.update((s) => {
      const newSelected = new Set(s.selectedIds);
      newSelected.add(requestId);
      return { ...s, selectedIds: newSelected };
    });
  }

  deselectRequest(requestId: string): void {
    this.state.update((s) => {
      const newSelected = new Set(s.selectedIds);
      newSelected.delete(requestId);
      return { ...s, selectedIds: newSelected };
    });
  }

  toggleSelection(requestId: string): void {
    if (this.state().selectedIds.has(requestId)) {
      this.deselectRequest(requestId);
    } else {
      this.selectRequest(requestId);
    }
  }

  selectAll(): void {
    const filtered = this.filteredRequests();
    this.state.update((s) => ({
      ...s,
      selectedIds: new Set(filtered.map((req) => req.id)),
    }));
  }

  deselectAll(): void {
    this.state.update((s) => ({ ...s, selectedIds: new Set<string>() }));
  }

  archiveSelected(): PrescriptionRequest[] {
    const { requests, selectedIds, archivedRequests } = this.state();
    const toArchive = requests.filter((req) => selectedIds.has(req.id));
    const remaining = requests.filter((req) => !selectedIds.has(req.id));

    this.state.update((s) => ({
      ...s,
      requests: remaining,
      archivedRequests: [...archivedRequests, ...toArchive],
      selectedIds: new Set<string>(),
      total: remaining.length,
    }));

    return toArchive;
  }

  exportSelected(): PrescriptionRequest[] {
    const { requests, selectedIds } = this.state();
    return requests.filter((req) => selectedIds.has(req.id));
  }

  reload(): void {
    this.state.update((s) => ({ ...s, error: null, loading: true }));
  }

  private loadFiltersFromStorage(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedTerm = localStorage.getItem('inbox_searchTerm');
      const savedType = localStorage.getItem('inbox_filterType') as PrescriptionRequestType | 'all' | null;
      if (savedTerm !== null) {
        this.state.update((s) => ({ ...s, searchTerm: savedTerm }));
      }
      if (savedType && (savedType === 'all' || ['labReport', 'renewal', 'freeText'].includes(savedType))) {
        this.state.update((s) => ({ ...s, filterType: savedType }));
      }
    }
  }
}
