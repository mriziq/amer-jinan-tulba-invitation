import flourishUrl from '../assets/images/flourish-top.svg';

interface FloralTopProps {
  className?: string;
}

/**
 * Delicate symmetric cream garland, reused as the hero crown and (flipped) as
 * the closing flourish. The asset is a viewBox-cropped version of the original
 * top-floral so it renders as a clean standalone ornament.
 */
export function FloralTop({ className }: FloralTopProps) {
  const classes = ['garland', className].filter(Boolean).join(' ');
  return <img className={classes} src={flourishUrl} alt="" aria-hidden="true" />;
}
