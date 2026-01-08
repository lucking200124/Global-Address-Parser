import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface ResultCardProps {
  label: string;
  value: string | null | undefined; // Main English Value
  subValue?: string | null | undefined; // Translation (displayed below)
  badge?: string | null | undefined; // Abbreviation/Code (displayed next to main value)
  copyValue?: string | null | undefined; // Specific string to copy
  icon: React.ReactNode;
  delay?: number;
}

export const ResultCard: React.FC<ResultCardProps> = ({ 
  label, 
  value, 
  subValue, 
  badge, 
  copyValue, 
  icon,
  delay = 0 
}) => {
  const [copied, setCopied] = useState(false);

  if (!value) return null;

  // Priority: copyValue -> badge -> value
  const textToCopy = copyValue || badge || value;

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="group relative bg-white/80 backdrop-blur-sm rounded-2xl border border-white/60 shadow-apple hover:shadow-apple-hover transition-all duration-300 p-5 flex flex-col justify-between"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3 text-apple-subtext mb-2">
          <div className="p-1.5 bg-gray-100 rounded-lg text-apple-text/80">
            {React.cloneElement(icon as React.ReactElement, { size: 16 })}
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider opacity-80">{label}</span>
        </div>
        
        <button
          onClick={handleCopy}
          className="text-apple-subtext hover:text-apple-blue transition-colors focus:outline-none"
          title={`Copy: ${textToCopy}`}
        >
          {copied ? (
            <div className="flex items-center gap-1.5 bg-green-50 text-green-600 px-2.5 py-1 rounded-full text-xs font-medium animate-in fade-in zoom-in duration-200">
              <Check size={12} />
              <span>Copied</span>
            </div>
          ) : (
            <div className="p-1.5 rounded-full hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100">
              <Copy size={16} />
            </div>
          )}
        </button>
      </div>

      <div className="mt-1">
        <div className="flex items-center flex-wrap gap-2">
          <span className="text-[17px] font-semibold text-apple-text leading-snug">
            {value}
          </span>
          {badge && (
            <span className="px-2 py-0.5 rounded-md bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
              {badge}
            </span>
          )}
        </div>
        
        {subValue && subValue !== value && (
          <p className="text-sm text-apple-subtext mt-1 font-medium">
            {subValue}
          </p>
        )}
      </div>
    </div>
  );
};