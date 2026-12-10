import type { Message } from './data';

export const ALL_SENDERS = 'all';

/** Every whitespace-separated term must appear in the subject, sender name or body (case-insensitive). */
export function searchMessages(list: Message[], query: string, sender: string): Message[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return list
    .filter((m) => sender === ALL_SENDERS || m.fromAddress === sender)
    .filter((m) => {
      const hay = `${m.subject} ${m.from} ${m.body.join(' ')}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatUtc(iso: string, withTime = false): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
  if (!withTime) return date;
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  return `${date}, ${time} UTC`;
}
