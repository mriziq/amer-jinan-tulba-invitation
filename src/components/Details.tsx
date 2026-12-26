import { invitation } from '../data/invitation';
import { FloralBottom } from './FloralBottom';
import { Reveal } from './Reveal';

/** The practical details — date, time and venue — presented as a centered list. */
export function Details() {
  return (
    <section className="details" id="details" aria-labelledby="details-heading">
      <FloralBottom className="details__flourish details__flourish--left" />
      <FloralBottom className="details__flourish details__flourish--right" />

      <Reveal>
        <h2 className="details__heading" id="details-heading">
          {invitation.detailsHeading}
        </h2>
      </Reveal>

      <dl className="details__list">
        {invitation.details.map((item, index) => (
          <Reveal
            key={item.label}
            className="details__item"
            delay={index * 120}
          >
            <dt className="details__label">{item.label}</dt>
            <dd className="details__value">
              {item.value.map((line) => (
                <span key={line} className="details__value-line">
                  {line}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
