import { Loader2, AlertCircle } from 'lucide-react';

export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="page-loader" role="status">
      <div className="row">
        <Loader2 className="spin" size={20} />
        <span>{label}</span>
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="alert" role="alert">
      <AlertCircle size={18} style={{ flex: 'none', marginTop: 2 }} />
      <div>
        <b>Could not load this page.</b>
        <div>{message}</div>
        {onRetry && (
          <button className="btn btn-secondary btn-sm" style={{ marginTop: 10 }} onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
