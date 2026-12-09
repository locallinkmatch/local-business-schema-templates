#!/usr/bin/env node
// Offline checks for LocalBusiness JSON-LD. No dependencies; Node 18+.
//
//   node scripts/validate.mjs                    check every template in templates/
//   node scripts/validate.mjs my-business.jsonld check your own filled-in copy
//                                                (also flags placeholders you forgot to replace)
//
// This catches common mistakes. It does not replace Google's Rich Results Test
// or the Schema Markup Validator, which check the full schema.org vocabulary.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Names people often use that are not valid schema.org types, or are deprecated.
const WRONG_TYPES = {
  ProfessionalService: 'deprecated by schema.org; use a specific type, or LocalBusiness',
  Attorney: 'deprecated by schema.org; use LegalService',
  LawFirm: 'not a schema.org type; use LegalService',
  Chiropractor: 'not a schema.org type; use MedicalBusiness',
  Optometrist: 'not a schema.org type; use Optometric',
  Physiotherapist: 'not a schema.org type; use Physiotherapy',
  PhysicalTherapist: 'not a schema.org type; use Physiotherapy',
  Veterinarian: 'not a schema.org type; use ["VeterinaryCare", "LocalBusiness"]',
  VeterinaryClinic: 'not a schema.org type; use ["VeterinaryCare", "LocalBusiness"]',
  Landscaper: 'not a schema.org type; use HomeAndConstructionBusiness',
  PestControl: 'not a schema.org type; use HomeAndConstructionBusiness',
  CleaningService: 'not a schema.org type; use HomeAndConstructionBusiness',
  Roofer: 'not a schema.org type; use RoofingContractor',
  Contractor: 'not a schema.org type; use GeneralContractor',
  Painter: 'not a schema.org type; use HousePainter',
  HVAC: 'not a schema.org type; use HVACBusiness',
  Barbershop: 'not a schema.org type; use HairSalon',
  Gym: 'not a schema.org type; use ExerciseGym',
  CarWash: 'not a schema.org type; use AutoWash',
  Accountant: 'not a schema.org type; use AccountingService',
  Daycare: 'not a schema.org type; use ChildCare',
  Cafe: 'not a schema.org type; use CafeOrCoffeeShop',
  Photographer: 'not a schema.org type; use LocalBusiness',
};
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const PLACEHOLDERS = [
  [/\[[^\]]+\]/, 'text in [square brackets]'],
  [/example\.com/, 'example.com'],
  [/555-555-01\d\d/, 'the 555 phone number'],
  [/12\.34567/, 'the 12.34567 coordinates'],
  [/cid=0{10,}/, 'the all-zero Google Maps cid'],
  [/your-(business|practice|restaurant)/, 'a "your-business" profile URL'],
];

function check(text, { strict }) {
  const errors = [];
  const warnings = [];
  // Accept a bare JSON-LD file or a <script type="application/ld+json"> snippet.
  const m = text.match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/i);
  let data;
  try {
    data = JSON.parse(m ? m[1] : text);
  } catch (e) {
    return { errors: [`invalid JSON: ${e.message}`], warnings };
  }

  if (!/^https?:\/\/schema\.org\/?$/.test(data['@context'] ?? '')) errors.push('"@context" should be "https://schema.org"');

  const types = [].concat(data['@type'] ?? []);
  if (!types.length) errors.push('missing "@type"');
  for (const t of types) if (WRONG_TYPES[t]) errors.push(`"@type": "${t}" is ${WRONG_TYPES[t]}`);
  if (types.includes('VeterinaryCare') && !types.includes('LocalBusiness'))
    warnings.push('VeterinaryCare is not a LocalBusiness type; use ["VeterinaryCare", "LocalBusiness"]');

  if (!data.name) errors.push('missing "name" (required by Google)');
  if (!data.address) errors.push('missing "address" (required by Google)');
  else if (data.address['@type'] !== 'PostalAddress') errors.push('"address" should be a PostalAddress');

  for (const k of ['url', 'telephone', 'geo', 'openingHoursSpecification', 'image'])
    if (data[k] === undefined) warnings.push(`no "${k}" (recommended)`);

  for (const k of ['review', 'aggregateRating'])
    if (data[k] !== undefined)
      errors.push(`"${k}" found: Google shows no stars for reviews a business hosts about itself, and fake ratings break its guidelines`);
  if (data.additionalType !== undefined) warnings.push('Google does not support "additionalType"; use an array in "@type"');

  if (data.telephone && !String(data.telephone).startsWith('+'))
    warnings.push('"telephone" should start with + and the country code');
  if (data.priceRange && String(data.priceRange).length >= 100) errors.push('"priceRange" must be under 100 characters');

  if (data.geo) {
    for (const k of ['latitude', 'longitude']) {
      const v = data.geo[k];
      // Read decimals from the source text: JSON.parse drops trailing zeros (45.50170 -> 45.5017).
      const src = (m ? m[1] : text).match(new RegExp(`"${k}"\\s*:\\s*-?\\d+(?:\\.(\\d+))?`));
      if (typeof v !== 'number') errors.push(`geo.${k} should be a number`);
      else if ((src?.[1] ?? '').length < 5) warnings.push(`geo.${k} has fewer than 5 decimal places`);
    }
  }

  for (const s of [].concat(data.openingHoursSpecification ?? [])) {
    for (const d of [].concat(s.dayOfWeek ?? [])) {
      const name = String(d).replace(/^https?:\/\/schema\.org\//, '');
      if (!DAYS.includes(name)) errors.push(`unknown dayOfWeek "${d}"`);
    }
    for (const k of ['opens', 'closes'])
      if (!/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(s[k] ?? '')) errors.push(`${k} "${s[k]}" should be HH:MM`);
  }

  if (strict) {
    const raw = JSON.stringify(data);
    for (const [re, label] of PLACEHOLDERS) if (re.test(raw)) errors.push(`placeholder left in: ${label}`);
  }
  return { errors, warnings };
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const strict = args.length > 0;
const files = strict
  ? args
  : readdirSync(join(root, 'templates'))
      .filter((f) => f.endsWith('.jsonld'))
      .sort()
      .map((f) => join(root, 'templates', f));

let failed = 0;
for (const f of files) {
  const { errors, warnings } = check(readFileSync(f, 'utf8'), { strict });
  const name = f.replace(root, '').replace(/^[\\/]/, '');
  if (errors.length) failed++;
  console.log(`${errors.length ? 'FAIL' : 'ok  '}  ${name}`);
  for (const e of errors) console.log(`      error: ${e}`);
  for (const w of warnings) console.log(`      warning: ${w}`);
}
console.log(`\n${files.length - failed} of ${files.length} passed`);
process.exit(failed ? 1 : 0);
