import { useState, type FormEvent } from 'react';
import { invitation } from '../data/invitation';
import { Reveal } from './Reveal';

type Response = { attendance: ('yes' | 'no')[]; email: string; plusOneName: string };
type Household = { guests: string[]; plusOne: boolean; response: Response | null };
const api = import.meta.env.VITE_RSVP_API_URL;
const initialToken = new URLSearchParams(window.location.hash.slice(1)).get('rsvp') || '';

export function Rsvp() {
  const [token, setToken] = useState(initialToken);
  const [household, setHousehold] = useState<Household | null>(null);
  const [attendance, setAttendance] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [bringingGuest, setBringingGuest] = useState(false);
  const [plusOneName, setPlusOneName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  async function call(path: string, data: object) {
    const response = await fetch(`${api}/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Please try again.');
    return result;
  }

  async function findInvitation(event: FormEvent) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const result: Household = await call('invitation', { token: token.trim().toLowerCase() });
      setHousehold(result);
      setAttendance(result.response?.attendance ?? result.guests.map(() => ''));
      setEmail(result.response?.email ?? '');
      setPlusOneName(result.response?.plusOneName ?? '');
      setBringingGuest(Boolean(result.response?.plusOneName));
    } catch (err) {
      setError(err instanceof Error && err.message === 'Invitation not found.' ? 'We could not find that invitation. Please check your personal link or code.' : 'We could not reach the RSVP service. Please try again.');
    } finally { setBusy(false); }
  }

  async function submitResponse(event: FormEvent) {
    event.preventDefault();
    if (attendance.some((value) => !value)) { setError('Please select a response for each guest.'); return; }
    if (bringingGuest && !plusOneName.trim()) { setError('Please enter your guest’s name.'); return; }
    setError('');
    setBusy(true);
    try {
      await call('response', { token: token.trim().toLowerCase(), attendance, email, plusOneName: bringingGuest ? plusOneName : '' });
      setSaved(true);
    } catch { setError('We could not save your response. Please try again.'); }
    finally { setBusy(false); }
  }

  return (
    <section className="rsvp" id="rsvp" aria-label="RSVP">
      <Reveal><p className="rsvp__line">{invitation.rsvpLine}</p></Reveal>
      {api && <div className="rsvp__form-wrap">
        {saved ? <div role="status" className="rsvp__confirmation"><h2>Thank you</h2><p>Your response has been received.</p><button type="button" onClick={() => setSaved(false)}>Update your response</button></div> : household ? (
          <form className="rsvp__form" onSubmit={submitResponse}>
            <h2>Kindly reply</h2><p>Please respond for each guest in your party.</p>
            {household.guests.map((guest, index) => <fieldset key={index}>
              <legend>{guest}</legend>
              <div className="rsvp__choices">{(['yes', 'no'] as const).map((choice) => <label key={choice}><input type="radio" name={`guest-${index}`} value={choice} required checked={attendance[index] === choice} onChange={() => setAttendance((previous) => previous.map((value, i) => i === index ? choice : value))} /> {choice === 'yes' ? 'Joyfully accepts' : 'Regretfully declines'}</label>)}</div>
            </fieldset>)}
            {household.plusOne && <fieldset><legend>Additional guest</legend><label><input type="checkbox" checked={bringingGuest} onChange={(e) => setBringingGuest(e.target.checked)} /> I am bringing a guest</label>{bringingGuest && <label className="rsvp__field">Guest name<input required maxLength={100} value={plusOneName} onChange={(e) => setPlusOneName(e.target.value)} autoComplete="off" /></label>}</fieldset>}
            <label className="rsvp__field">Email address<input type="email" required maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            {error && <p className="rsvp__error" role="alert">{error}</p>}
            <button className="rsvp__button" disabled={busy}>{busy ? 'Sending…' : 'Send response'}</button>
            <button className="rsvp__back" type="button" onClick={() => { setHousehold(null); setError(''); }}>Use a different invitation</button>
          </form>
        ) : <form className="rsvp__form" onSubmit={findInvitation}>
          <h2>Kindly reply</h2><p>Enter the invitation code from your personal link to find your party.</p>
          <label className="rsvp__field">Invitation code<input required value={token} onChange={(e) => setToken(e.target.value)} autoCapitalize="none" autoComplete="off" spellCheck={false} /></label>
          {error && <p className="rsvp__error" role="alert">{error}</p>}
          <button className="rsvp__button" disabled={busy}>{busy ? 'Finding your invitation…' : 'Find my invitation'}</button>
        </form>}
      </div>}
    </section>
  );
}
