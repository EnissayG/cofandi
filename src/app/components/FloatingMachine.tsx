import { asset } from '../utils/asset';
import { FloatingProduct } from './FloatingProduct';

const machineRender = asset('machine-stand.webp');

export function FloatingMachine({
  alt,
  className = '',
  eager = false,
}: {
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <FloatingProduct className={`product--machine ${className}`}>
      <img
        src={machineRender}
        alt={alt}
        width={559}
        height={927}
        className="product-machine-img"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </FloatingProduct>
  );
}
