import { formatTimestamp } from './time-format.util';

describe('formatTimestamp', () => {
  it('should format ISO timestamp correctly', () => {
    const isoString = '2024-01-15T14:30:00.000Z';
    const result = formatTimestamp(isoString);
    expect(result).toMatch(/\d{2}:\d{2} \d{2}\/\d{2}\/\d{4}/);
  });

  it('should handle different dates', () => {
    const isoString = '2024-12-25T09:15:00.000Z';
    const result = formatTimestamp(isoString);
    expect(result).toContain('25/12/2024');
  });
});

