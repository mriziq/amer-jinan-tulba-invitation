import { invitation } from '../data/invitation';
import { Reveal } from './Reveal';

/** A single RSVP request line, placed between the details and the closing. */
export function Rsvp() {
  return (
    <section className="rsvp" aria-label="RSVP">
      <Reveal>
        <p className="rsvp__line">{invitation.rsvpLine}</p>
      </Reveal>
    </section>
  );
}
