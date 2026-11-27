import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface RollLinkProps {
  to: string;
  children: string;
  variant?: 'solid' | 'clay' | 'outline' | 'outline-light';
  cursor?: string;
  className?: string;
}

const VARIANTS: Record<NonNullable<RollLinkProps['variant']>, string> = {
  solid: 'bg-ink text-bone-light',
  clay: 'bg-clay text-bone-light',
  outline: 'border border-ink text-ink',
  'outline-light': 'border border-bone-light/50 text-bone-light',
};

const FILLS: Record<NonNullable<RollLinkProps['variant']>, string> = {
  solid: 'bg-clay',
  clay: 'bg-ink',
  outline: 'bg-ink',
  'outline-light': 'bg-bone-light',
};

const HOVER_TEXT: Record<NonNullable<RollLinkProps['variant']>, string> = {
  solid: '',
  clay: '',
  outline: 'group-hover:text-bone-light',
  'outline-light': 'group-hover:text-ink',
};

/**
 * Button with a "text roll": the label slides up and an identical one rolls in
 * from below while a fill wipes across behind it.
 */
export const RollLink: React.FC<RollLinkProps> = ({
  to,
  children,
  variant = 'solid',
  cursor,
  className = '',
}) => (
  <Link
    to={to}
    data-cursor={cursor}
    className={`group relative inline-flex items-center gap-3 overflow-hidden px-7 py-4 text-xs uppercase tracking-[0.2em] font-medium whitespace-nowrap ${VARIANTS[variant]} ${className}`}
  >
    <span
      aria-hidden="true"
      className={`absolute inset-0 ${FILLS[variant]} translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
    />
    <span className={`relative block overflow-hidden h-[1.2em] leading-[1.2em] ${HOVER_TEXT[variant]} transition-colors duration-500`}>
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {children}
      </span>
    </span>
    <ArrowRight
      size={15}
      className={`relative transition-transform duration-500 group-hover:translate-x-1 ${HOVER_TEXT[variant]}`}
    />
  </Link>
);
