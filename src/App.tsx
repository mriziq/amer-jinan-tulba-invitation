import { Closing } from './components/Closing';
import { Details } from './components/Details';
import { Hero } from './components/Hero';
import { Rsvp } from './components/Rsvp';

export function App() {
  return (
    <div className="site">
      <div className="site__grain" aria-hidden="true" />

      <div className="frame">
        <div className="frame__inner">
          <main>
            <Hero />
            <Details />
            <Rsvp />
          </main>
          <Closing />
        </div>
      </div>
    </div>
  );
}
