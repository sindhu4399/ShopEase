import { RotateCw } from 'lucide-react';

export default function ApiError({ message, onRetry }) {
  return <div className="api-error" role="alert"><span className="error-mark">!</span><h2>We hit a little snag.</h2><p>{message}</p><button className="button button-dark" onClick={onRetry}><RotateCw size={16} /> Try again</button></div>;
}
