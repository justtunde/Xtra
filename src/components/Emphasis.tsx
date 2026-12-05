import React from 'react';

/** Renders `*wrapped*` words in italic. Plain text otherwise. */
export const Emphasis: React.FC<{ text: string; className?: string }> = ({
  text,
  className = 'italic',
}) => (
  <>
    {text.split('*').map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className={className}>
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    )}
  </>
);
