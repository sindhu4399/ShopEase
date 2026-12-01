import { AlertCircle, Check, Info } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;
  const Icon = toast.type === 'error' ? AlertCircle : toast.type === 'neutral' ? Info : Check;
  const isError = toast.type === 'error';
  return (
    <div className={`toast toast-${toast.type}`} role={isError ? 'alert' : 'status'} aria-live={isError ? 'assertive' : 'polite'} aria-atomic="true" key={toast.id}>
      <span className="toast-icon"><Icon size={17} /></span>
      {toast.message}
    </div>
  );
}
