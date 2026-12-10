import { Loader2 } from 'lucide-react';

export default function Button({
  variant = 'primary',
  size,
  icon: Icon,
  loading = false,
  iconOnly = false,
  children,
  className = '',
  ...props
}) {
  const cls = ['btn', `btn-${variant}`, size === 'sm' && 'btn-sm', iconOnly && 'btn-icon', className].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={loading || props.disabled} {...props}>
      {loading ? <Loader2 size={16} className="spin" /> : Icon ? <Icon size={16} /> : null}
      {children}
    </button>
  );
}
