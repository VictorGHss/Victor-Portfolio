import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}

export default function CopyEmailButton({ email, copyLabel, copiedLabel }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard not available (older browser or insecure context); the mailto link next to the button still works
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn btn--secondary"
      aria-live="polite"
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span>{copied ? copiedLabel : copyLabel}</span>
      </span>
    </button>
  );
}
