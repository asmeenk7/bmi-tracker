import { AlertCircle } from 'lucide-react';

export default function ErrorText({ message }) {
  return (
    <span className="error-text">
      {message && (
        <>
          <AlertCircle size={14} />
          {message}
        </>
      )}
    </span>
  );
}
