import type {AnchorHTMLAttributes, ReactNode} from 'react';
import {navigate} from '../../app/router';

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {to: string; children: ReactNode};

export function Link({to, className, children, onClick, ...props}: LinkProps) {
  return <a href={to} className={className} onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) { event.preventDefault(); navigate(to); } }} {...props}>{children}</a>;
}
