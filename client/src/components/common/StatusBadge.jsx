const TONE = {
  Active: 'success',
  Potential: 'signal',
  Inactive: '',
  Pending: 'signal',
  Done: 'success',
  High: 'danger',
  Medium: 'signal',
  Low: '',
  admin: 'primary',
  manager: 'signal',
  staff: '',
};

export default function StatusBadge({ value, label, dot = true }) {
  const tone = TONE[value] ? `badge-${TONE[value]}` : '';
  return <span className={`badge ${tone} ${dot ? '' : 'plain'}`}>{label || value}</span>;
}
