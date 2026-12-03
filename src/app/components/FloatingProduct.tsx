import type { ReactNode } from 'react';
import { useSettleOnView } from '../utils/useSettleOnView';

export function FloatingProduct({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, settled } = useSettleOnView<HTMLDivElement>();

  return (
    <div ref={ref} className={`product will-settle${settled ? ' is-settled' : ''} ${className}`}>
      <div className="product-float">{children}</div>
      <span className="product-shadow" aria-hidden="true" />
    </div>
  );
}
