import { PrescriptionRequest } from '../models/prescription-request.model';

export function exportToJson(requests: PrescriptionRequest[], filename = 'inbox-export.json'): void {
  const json = JSON.stringify(requests, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  downloadBlob(blob, filename);
}

export function exportToCsv(requests: PrescriptionRequest[], filename = 'inbox-export.csv'): void {
  if (requests.length === 0) {
    return;
  }

  const headers = ['ID', 'Type', 'Sender', 'Timestamp', 'Sync Duration', 'Message', 'Is Read'];
  const rows = requests.map((req) => [
    req.id,
    req.type,
    req.senderName,
    req.timestampIso,
    req.syncDuration,
    sanitizeCsvCell(req.message),
    req.isRead ? 'Yes' : 'No',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, filename);
}

function sanitizeCsvCell(value: string): string {
  if (typeof value !== 'string') {
    value = String(value);
  }
  return value
    .replace(/"/g, '""')
    .replace(/\n/g, ' ')
    .replace(/\r/g, '')
    .replace(/=/g, "'=");
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

