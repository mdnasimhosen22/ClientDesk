// সব তারিখ 'YYYY-MM-DD' string হিসেবে রাখা হয় (timezone ঝামেলা এড়াতে)
const pad = (n) => String(n).padStart(2, '0');

export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayISO = () => toISO(new Date());

export const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toISO(d);
};

const parse = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export function formatDate(iso) {
  if (!iso) return '—';
  return parse(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function diffDays(iso) {
  return Math.round((parse(iso) - parse(todayISO())) / 86400000);
}

export function relativeDay(iso) {
  if (!iso) return '—';
  const n = diffDays(iso);
  if (n === 0) return 'Today';
  if (n === 1) return 'Tomorrow';
  if (n === -1) return 'Yesterday';
  if (n > 1) return `In ${n} days`;
  return `${-n} days ago`;
}

export const isOverdue = (iso) => !!iso && diffDays(iso) < 0;
export const isToday = (iso) => !!iso && diffDays(iso) === 0;

export function formatBytes(n = 0) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
