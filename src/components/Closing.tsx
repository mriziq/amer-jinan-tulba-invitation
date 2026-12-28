import { invitation } from '../data/invitation';
import { Reveal } from './Reveal';

/** Footer: a closing sentiment anchored by the couple's names and the date. */
export function Closing() {
  return (
    <footer className="closing" aria-label="Closing">
      <Reveal>
        <p className="closing__line">{invitation.closing}</p>
      </Reveal>

      <Reveal delay={120}>
        <p className="closing__names">{invitation.footerNames}</p>
        <p className="closing__date">{invitation.footerDate}</p>
      </Reveal>

      <Reveal delay={240}>
        <div className="closing__floral" aria-hidden="true" />
      </Reveal>
    </footer>
  );
}
