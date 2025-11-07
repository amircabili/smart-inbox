import { InboxStore } from './inbox.store';
import { PrescriptionRequest } from '../../core/models/prescription-request.model';

describe('InboxStore', () => {
  let store: InboxStore;

  beforeEach(() => {
    store = new InboxStore();
  });

  it('should initialize with empty state', () => {
    expect(store.loading()).toBe(false);
    expect(store.error()).toBeNull();
    expect(store.requests().length).toBe(0);
    expect(store.total()).toBe(0);
    expect(store.isEmpty()).toBe(true);
  });

  it('should set loading state', () => {
    store.setLoading(true);
    expect(store.loading()).toBe(true);
    store.setLoading(false);
    expect(store.loading()).toBe(false);
  });

  it('should set error state', () => {
    store.setError('Test error');
    expect(store.error()).toBe('Test error');
    expect(store.loading()).toBe(false);
  });

  it('should set requests', () => {
    const mockRequests: PrescriptionRequest[] = [
      {
        id: '1',
        type: 'labReport',
        senderName: 'Dr. Test',
        timestampIso: new Date().toISOString(),
        syncDuration: '1 min.',
        message: 'Test message',
        isRead: false,
      },
    ];

    store.setRequests(mockRequests, 1);
    expect(store.requests().length).toBe(1);
    expect(store.total()).toBe(1);
    expect(store.loading()).toBe(false);
    expect(store.error()).toBeNull();
  });

  it('should clear error on reload', () => {
    store.setError('Error');
    store.reload();
    expect(store.error()).toBeNull();
    expect(store.loading()).toBe(true);
  });
});

