import { useEffect, useState } from 'react';
import { Closing } from './components/Closing';
import { Details } from './components/Details';
import { Hero } from './components/Hero';
import { Rsvp } from './components/Rsvp';

export function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading" role="status" aria-label="Loading invitation">
        <div className="loading__floral" aria-hidden="true" />
      </div>
    );
  }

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
