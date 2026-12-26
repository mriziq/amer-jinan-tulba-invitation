/**
 * Single source of truth for the invitation copy.
 *
 * Glyph constraint: the embedded Monterchi subset only contains A–Z, digits
 * 0–7, and `, : ' —`. Every English string here deliberately avoids P, Q, X,
 * 8, 9, lowercase, `&` and `.` so nothing falls back to a mismatched font.
 */
export interface DetailItem {
  label: string;
  value: string[];
}

export interface Invitation {
  /** Small line above the names. */
  eyebrow: string;
  /** Arabic calligraphy of the couple's names. */
  arabicNames: string;
  /** English rendering of the couple's names. */
  names: string;
  /** The formal invitation line. */
  inviteLine: string;
  /** RSVP request line (avoids P/Q/X/8/9 for the Monterchi subset). */
  rsvpLine: string;
  /** Heading for the practical details section. */
  detailsHeading: string;
  details: DetailItem[];
  /** Closing sentiment. */
  closing: string;
  /** Names repeated in the footer. */
  footerNames: string;
  /** Date repeated in the footer. */
  footerDate: string;
  /** Scroll cue text. */
  scrollHint: string;
}

export const invitation: Invitation = {
  eyebrow: 'TOGETHER WITH THEIR FAMILIES',
  arabicNames: 'جنان و عمرو',
  names: 'JINAN AND AMER',
  inviteLine: 'INVITE YOU TO THEIR TULBA ENGAGEMENT CELEBRATION',
  rsvpLine: 'KINDLY CONFIRM YOUR ATTENDANCE',
  detailsHeading: 'WHEN AND WHERE',
  details: [
    { label: 'DATE', value: ['JANUARY 16, 2027'] },
    { label: 'TIME', value: ['ONE O\u2019CLOCK IN THE', 'AFTERNOON'] },
    {
      label: 'VENUE',
      value: ['NEW REZA\u2019S: 40 N TOWER RD,', 'OAK BROOK, 60523'],
    },
  ],
  closing: 'WE LOOK FORWARD TO CELEBRATING WITH YOU',
  footerNames: 'JINAN AND AMER',
  footerDate: 'JANUARY 16, 2027',
  scrollHint: 'SCROLL',
};
