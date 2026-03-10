export function formatDate(isoDate: string | undefined): string {
  if (!isoDate) return '—';
  try {
    return new Date(isoDate).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export function formatEuCode(code: string): string {
  // EU codes like FI000013587939 — display as-is
  return code;
}
