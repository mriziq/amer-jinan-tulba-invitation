# RSVP setup

The site remains on GitHub Pages. A Cloudflare Worker and D1 database hold the private guest list and responses. The RSVP form is connected to the deployed Worker using `VITE_RSVP_API_URL` in `.env.production`. No email confirmation is sent; the email address is recorded with the reply.

## Deploy the backend

1. To deploy to a new account, sign in to a Cloudflare account with Wrangler (`npx wrangler@4 login`) or provide `CLOUDFLARE_API_TOKEN` in the environment. Never commit a token.
2. Create a D1 database: `npx wrangler@4 d1 create tulba-rsvp`. Copy its ID into `worker/wrangler.jsonc` as `database_id`.
3. Create its table: `npx wrangler@4 d1 execute tulba-rsvp --remote --config worker/wrangler.jsonc --file worker/schema.sql`.
4. Deploy: `npx wrangler@4 deploy --config worker/wrangler.jsonc`. If needed, register a workers.dev subdomain in the Cloudflare dashboard first.
5. If using a different Worker, update the public URL in `.env.production` (no trailing slash), then run `npm run deploy`. The URL is public; never put tokens or guest information in this file.

The Worker accepts requests only from the listed site and local development origins in `worker/index.js`. Add any custom domain there before changing the site's domain. Origin checks are not authentication; a household's random invitation link is its credential.

## Prepare household links

Keep guest data and invitation links outside version control. For example, create `private/guests.json` with this structure, replacing the example with your real guests:

```json
[
  { "guests": ["Guest One", "Guest Two"], "plusOne": false },
  { "guests": ["Guest Three"], "plusOne": true }
]
```

Each household must contain 1–20 names. `plusOne` allows one additional named guest. Run:

```sh
node scripts/prepare-invitations.mjs private/guests.json private/invitations
npx wrangler@4 d1 execute tulba-rsvp --remote --config worker/wrangler.jsonc --file private/invitations.sql
```

The generated `private/invitations.json` maps names to unique links to send privately. A link grants access to that household's invitation and response, so do not post it publicly. Keep the JSON file securely: the database stores only a hash, and the links cannot be recovered from it. Do not run the generator again for the same households without deliberately managing duplicates. Neither source lists nor generated files belong in the public repository.

## View responses

In the Cloudflare D1 dashboard, query `SELECT guests, plus_one, response, updated_at FROM households` or use Wrangler's D1 execute command. The response JSON includes each guest's attendance in the same order as `guests`, the contact email, and any additional guest's name. A guest can update their response using the same link. Export and store a private backup before the event.

## Local check

`node --test tests/rsvp.test.js` checks the Worker logic. To test with a local D1 database, execute the schema with `--local` instead of `--remote`, start `npx wrangler@4 dev --local --config worker/wrangler.jsonc --port 8787`, then run Vite with `VITE_RSVP_API_URL=http://127.0.0.1:8787 npm run dev`. The local D1 state is ignored by git.
