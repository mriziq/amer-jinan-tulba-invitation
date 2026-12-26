import { invitation } from '../data/invitation';
import { Divider } from './Divider';
import { FloralTop } from './FloralTop';

/** Full-viewport opening: garland crown, names in Arabic + English, invite line. */
export function Hero() {
  return (
    <section className="hero" aria-label="Invitation">
      <FloralTop className="hero__garland" />
      <p className="hero__eyebrow">{invitation.eyebrow}</p>

      <h1 className="hero__title">
        <span className="hero__arabic" lang="ar" dir="rtl">
          {invitation.arabicNames}
        </span>
        <span className="hero__names">{invitation.names}</span>
      </h1>

      <Divider />

      <p className="hero__invite">{invitation.inviteLine}</p>

      <a className="hero__scroll" href="#details">
        <span className="hero__scroll-label">{invitation.scrollHint}</span>
        <span className="hero__scroll-chevron" aria-hidden="true" />
      </a>
    </section>
  );
}
