import bottomFloralUrl from '../assets/images/bottom-floral.png';

interface FloralBottomProps {
  className?: string;
}

/**
 * Tall vertical flourish. The original PNG is dark maroon, which disappears on
 * the maroon page, so its alpha channel is used as a CSS mask over a cream
 * background — recoloring the ornament without a filter hack.
 */
export function FloralBottom({ className }: FloralBottomProps) {
  const maskStyle = {
    backgroundColor: 'var(--cream)',
    WebkitMaskImage: `url(${bottomFloralUrl})`,
    maskImage: `url(${bottomFloralUrl})`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
  };

  return <div className={className} aria-hidden="true" style={maskStyle} />;
}
