import React from 'react';

export const BrandedLoader: React.FC = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[70vh] flex flex-col items-center justify-center bg-bone px-6"
    >
      <span className="font-serif text-4xl text-ink tracking-tight mb-4">
        Xtra
      </span>
      <div className="w-32 h-px bg-ink/15 overflow-hidden relative">
        <div className="w-1/2 h-full bg-clay animate-[marquee-scroll_1.2s_ease-in-out_infinite]" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
};
