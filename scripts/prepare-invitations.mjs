import { randomBytes, createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const [inputPath, outputPrefix] = process.argv.slice(2);
if (!inputPath || !outputPrefix) throw new Error('Usage: node scripts/prepare-invitations.mjs guest-list.json private/output-prefix');
const households = JSON.parse(readFileSync(inputPath, 'utf8'));
if (!Array.isArray(households) || !households.length) throw new Error('Guest list must be a nonempty array.');
const sql = [];
const links = [];
for (const household of households) {
  if (!Array.isArray(household.guests) || !household.guests.length || household.guests.length > 20 || household.guests.some((name) => typeof name !== 'string' || !name.trim() || name.length > 100) || typeof household.plusOne !== 'boolean') throw new Error('Each household needs 1–20 guest names and a true/false plusOne.');
  const token = randomBytes(16).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  const names = household.guests.map((name) => name.trim());
  const quote = (value) => `'${value.replaceAll("'", "''")}'`;
  sql.push(`INSERT INTO households (token_hash, guests, plus_one) VALUES (${quote(hash)}, ${quote(JSON.stringify(names))}, ${household.plusOne ? 1 : 0});`);
  links.push({ guests: names, url: `https://mriziq.github.io/amer-jinan-tulba-invitation/#rsvp=${token}` });
}
writeFileSync(`${outputPrefix}.sql`, sql.join('\n') + '\n', { flag: 'wx', mode: 0o600 });
writeFileSync(`${outputPrefix}.json`, JSON.stringify(links, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
console.log(`Prepared ${links.length} household invitations. Keep both output files private.`);
