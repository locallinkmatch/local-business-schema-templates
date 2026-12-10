# LocalBusiness Schema Templates (JSON-LD) by Trade

Copy-paste JSON-LD structured data for 33 local trades: plumbers, electricians, HVAC, roofers, dentists, salons, auto shops, law firms, restaurants and more. Each template uses the most specific schema.org type for the trade. Each one has the fields that matter for local search and a services list written for that trade.

Every template passes the [Schema Markup Validator](https://validator.schema.org/) with no errors or warnings, and the repo's own check (`node scripts/validate.mjs`).

## How to use a template

1. Find your trade in the table below and open its file.
2. Replace every placeholder (see [Placeholders](#placeholders)). Delete any line you can't fill in truthfully.
3. Wrap it in a script tag and add it to the page about your business, usually the homepage or contact page. If you have several locations, add one block to each location page.

   ```html
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@type": "Plumber",
     "name": "Your Business Name",
     ...
   }
   </script>
   ```

4. Test it (see [Testing](#testing)).

If your SEO plugin (Yoast, Rank Math, etc.) already outputs a LocalBusiness block, edit that one instead of adding a second. Two different blocks for the same business make it unclear which one is right.

## Trades and schema.org types

"Fallback" means schema.org has no type for that trade, so the template uses the closest general type.

### Home services

| Trade | `@type` | Notes | Template |
|---|---|---|---|
| Plumber | `Plumber` | | [plumber.jsonld](templates/plumber.jsonld) |
| Electrician | `Electrician` | | [electrician.jsonld](templates/electrician.jsonld) |
| HVAC (heating and cooling) | `HVACBusiness` | | [hvac.jsonld](templates/hvac.jsonld) |
| Roofer | `RoofingContractor` | | [roofing-contractor.jsonld](templates/roofing-contractor.jsonld) |
| General contractor / remodeler | `GeneralContractor` | | [general-contractor.jsonld](templates/general-contractor.jsonld) |
| Painter | `HousePainter` | | [house-painter.jsonld](templates/house-painter.jsonld) |
| Locksmith | `Locksmith` | Shows 24/7 hours | [locksmith.jsonld](templates/locksmith.jsonld) |
| Movers | `MovingCompany` | | [moving-company.jsonld](templates/moving-company.jsonld) |
| Landscaper / lawn care | `HomeAndConstructionBusiness` | Fallback | [landscaper.jsonld](templates/landscaper.jsonld) |
| Pest control | `HomeAndConstructionBusiness` | Fallback | [pest-control.jsonld](templates/pest-control.jsonld) |
| House cleaning | `HomeAndConstructionBusiness` | Fallback | [house-cleaning.jsonld](templates/house-cleaning.jsonld) |
| Garage door repair | `HomeAndConstructionBusiness` | Fallback | [garage-door-repair.jsonld](templates/garage-door-repair.jsonld) |

### Health

| Trade | `@type` | Notes | Template |
|---|---|---|---|
| Dentist | `Dentist` | | [dentist.jsonld](templates/dentist.jsonld) |
| Chiropractor | `MedicalBusiness` | Fallback: there is no `Chiropractor` type | [chiropractor.jsonld](templates/chiropractor.jsonld) |
| Physical therapist / physiotherapist | `Physiotherapy` | | [physical-therapist.jsonld](templates/physical-therapist.jsonld) |
| Optometrist | `Optometric` | | [optometrist.jsonld](templates/optometrist.jsonld) |
| Veterinarian | `["VeterinaryCare", "LocalBusiness"]` | `VeterinaryCare` alone is not a LocalBusiness type, so hours, geo and price range would not be valid on it | [veterinarian.jsonld](templates/veterinarian.jsonld) |

### Beauty and fitness

| Trade | `@type` | Notes | Template |
|---|---|---|---|
| Hair salon | `HairSalon` | | [hair-salon.jsonld](templates/hair-salon.jsonld) |
| Barbershop | `HairSalon` | Closest type: there is no `Barbershop` type | [barbershop.jsonld](templates/barbershop.jsonld) |
| Nail salon | `NailSalon` | | [nail-salon.jsonld](templates/nail-salon.jsonld) |
| Gym / fitness studio | `ExerciseGym` | | [gym.jsonld](templates/gym.jsonld) |

### Automotive

| Trade | `@type` | Notes | Template |
|---|---|---|---|
| Auto repair | `AutoRepair` | | [auto-repair.jsonld](templates/auto-repair.jsonld) |
| Auto body / collision repair | `AutoBodyShop` | | [auto-body-shop.jsonld](templates/auto-body-shop.jsonld) |
| Car wash / detailing | `AutoWash` | | [car-wash.jsonld](templates/car-wash.jsonld) |

### Professional services

| Trade | `@type` | Notes | Template |
|---|---|---|---|
| Real estate agent | `RealEstateAgent` | | [real-estate-agent.jsonld](templates/real-estate-agent.jsonld) |
| Lawyer / law firm | `LegalService` | `Attorney` is deprecated | [law-firm.jsonld](templates/law-firm.jsonld) |
| Accountant / CPA | `AccountingService` | | [accountant.jsonld](templates/accountant.jsonld) |
| Insurance agency | `InsuranceAgency` | | [insurance-agency.jsonld](templates/insurance-agency.jsonld) |
| Photographer | `LocalBusiness` | Fallback: no `Photographer` type, and `ProfessionalService` is deprecated | [photographer.jsonld](templates/photographer.jsonld) |

### Food, retail and other

| Trade | `@type` | Notes | Template |
|---|---|---|---|
| Restaurant | `Restaurant` | Adds `servesCuisine`, `menu`, `acceptsReservations` | [restaurant.jsonld](templates/restaurant.jsonld) |
| Café / coffee shop | `CafeOrCoffeeShop` | Adds `servesCuisine`, `menu` | [cafe.jsonld](templates/cafe.jsonld) |
| Florist | `Florist` | | [florist.jsonld](templates/florist.jsonld) |
| Daycare / childcare | `ChildCare` | | [childcare.jsonld](templates/childcare.jsonld) |

### A business in two trades

Google accepts an array of types, for example `"@type": ["Plumber", "HVACBusiness"]`. Only do this if you really offer both. Google doesn't support `additionalType`.

## Placeholders

| In the template | Replace with |
|---|---|
| `[Business Name]` | Your real business name, exactly as on your Google Business Profile and signage. No added keywords. |
| `[One or two sentences ...]` | A short description that matches text already on the page. |
| `https://www.example.com/` | The URL of the page the markup sits on. |
| `https://www.example.com/#business` (`@id`) | The same URL plus `#business`. Keep it the same over time. |
| `+1-555-555-0100` | Your main phone number with country and area code. |
| `[Street Address]`, `[City]`, `[State or Province]`, `[Postal Code]` | Your address as it appears on your Business Profile. |
| `US` | Your two-letter country code (`CA`, `GB`, `AU`, ...). |
| `12.34567`, `-12.34567` | Your latitude and longitude, at least 5 decimal places. In Google Maps, right-click your location and click the coordinates to copy them. |
| `https://www.google.com/maps?cid=0000000000000000000` | The link to your listing in Google Maps (Share, then Copy link). |
| `[City]`, `[Nearby City]` in `areaServed` | Towns you actually serve. |
| `https://www.facebook.com/your-business`, etc. | Profiles you own. Delete the ones you don't have. |
| `https://www.example.com/images/...jpg` | Real photos of your business, hosted where Google can crawl them. |
| `$$` | Your price range: `$` to `$$$$`, or a range like `$100-$500`. Under 100 characters. |
| Opening hours | Your real hours, the same as on your Business Profile. |
| Services list | The services named on the page. Add or remove items. |

`node scripts/validate.mjs your-file.jsonld` flags any placeholder you missed.

## Field notes

**No storefront (service-area businesses).** Google's guide lists `address` as required and doesn't cover businesses that hide their address. The usual approach is to match your Business Profile: if you hide your street address there, remove `streetAddress` and keep city, region, postal code and country. Remove `geo` too if it would point at your home. List the towns you serve in `areaServed`.

**Service radius instead of towns.** `areaServed` also accepts a circle. `geoRadius` is in metres.

```json
"areaServed": {
  "@type": "GeoCircle",
  "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 12.34567, "longitude": -12.34567 },
  "geoRadius": 40000
}
```

**Hours.** From [Google's local business guide](https://developers.google.com/search/docs/appearance/structured-data/local-business):

- Open 24 hours: `"opens": "00:00"` and `"closes": "23:59"` (see the locksmith template).
- Closed all day: `"opens": "00:00"` and `"closes": "00:00"`. Days you're always closed can simply be left out.
- Holiday or seasonal hours: add another `OpeningHoursSpecification` with `validFrom` and `validThrough` dates (`YYYY-MM-DD`).
- Past midnight: one entry, for example `"dayOfWeek": "Saturday", "opens": "18:00", "closes": "03:00"`.

**Several locations.** Give each location its own page and its own block, with its own `@id`, address, phone and hours.

**What markup does and doesn't do.** It helps Google read your name, address, hours and services without guessing. It doesn't guarantee a rich result or a ranking boost. In the map results, your Google Business Profile matters far more.

## What not to do

- **Don't add `review` or `aggregateRating` about your own business.** Google's [review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) say that if a business controls the reviews about itself, its `LocalBusiness` or `Organization` pages are not eligible for star ratings. That includes reviews shown through a Google or Facebook reviews widget on your own site.
- **Don't invent ratings or reviews.** Google's [structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) say issues like this can lead to a manual action, and the page loses rich results.
- **Don't mark up anything visitors can't see.** Google: "Don't mark up content that is not visible to readers of the page." Your hours, phone and services should be on the page too.
- **Don't stuff keywords into `name`.** "Joe's Plumbing", not "Joe's Plumbing - Best Emergency Plumber Springfield".
- **Don't list towns you don't serve** in `areaServed`.
- **Don't use made-up or deprecated types.** See the next section.

## Types that don't exist

These come up often. Checked against schema.org (version 30.1) in December 2026.

| People write | What it is | Use instead |
|---|---|---|
| `Chiropractor` | Not a type | `MedicalBusiness` |
| `Landscaper`, `PestControl`, `CleaningService` | Not types | `HomeAndConstructionBusiness` |
| `Roofer` | Not a type | `RoofingContractor` |
| `Contractor` | Not a type | `GeneralContractor` |
| `Painter` | Not a type | `HousePainter` |
| `HVAC` | Not a type | `HVACBusiness` |
| `Barbershop` | Not a type | `HairSalon` |
| `Gym` | Not a type | `ExerciseGym` |
| `CarWash` | Not a type | `AutoWash` |
| `Accountant` | Not a type | `AccountingService` |
| `LawFirm` | Not a type | `LegalService` |
| `Attorney` | Deprecated | `LegalService` |
| `ProfessionalService` | Deprecated | The specific type, or `LocalBusiness` |
| `Optometrist` | Not a type | `Optometric` |
| `Physiotherapist`, `PhysicalTherapist` | Not types | `Physiotherapy` |
| `Veterinarian`, `VeterinaryClinic` | Not types | `["VeterinaryCare", "LocalBusiness"]` |
| `Daycare` | Not a type | `ChildCare` |
| `Cafe` | Not a type | `CafeOrCoffeeShop` |
| `Photographer` | Not a type | `LocalBusiness` |

The Schema Markup Validator flags types that don't exist, but it doesn't warn about deprecated ones. `scripts/validate.mjs` catches both.

## Testing

1. **Offline check:** `node scripts/validate.mjs your-file.jsonld` (Node 18 or later, no install). It flags leftover placeholders, the types above, missing required fields, self-review markup and badly formatted hours.
2. **[Schema Markup Validator](https://validator.schema.org/):** paste your code. It checks every type and property against the schema.org vocabulary.
3. **[Google Rich Results Test](https://search.google.com/test/rich-results):** paste the code or test your live URL to see what Google reads.

After you publish, Google picks up the change the next time it crawls the page. That can take days or weeks.

## Contributing

Want another trade? Open an issue or a pull request. Use the most specific type on [schema.org](https://schema.org/LocalBusiness), keep the same placeholder style, and run `node scripts/validate.mjs` before opening the PR. The same check runs on every pull request.

## About

These templates are maintained by [LocalLinkMatch](https://locallinkmatch.com/). LocalLinkMatch matches local businesses whose services fit together, such as a roofer and a gutter installer, or a realtor and a home inspector, so they can refer customers and create useful content together.

Released under the [MIT No Attribution license](LICENSE): copy them into any site, no credit needed.
