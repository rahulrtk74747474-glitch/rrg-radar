# Haryana Waste Industry Database

A standalone, editable database for mapping Haryana industries, industrial clusters and the waste/by-products they generate, with a focus on finding profitable recycling, aggregation, recovery and reuse opportunities.

> This project lives in its own folder/branch and does not modify the RRG application. It is intended to be moved to its own repository when desired.

## What is included

- Coverage of all 22 Haryana districts.
- Major industrial cities/towns and known industrial clusters.
- Industry types and likely waste streams.
- Waste category: metal, plastic, textile, agro/food, wood, packaging, oil, e-waste, mineral, chemical and mixed.
- Hazardous/regulated flag.
- Possible buyer/reuse route.
- Business opportunity and priority rating.
- Verification status so official cluster information is not mixed with exploratory leads.
- Manual Add / Edit / Delete.
- Search and filters.
- Export to JSON and CSV.
- Import JSON to restore or replace the working database.
- Browser localStorage persistence for manual changes.
- Reset to the GitHub seed database at any time.

## Run

Because this is a static application, serve the folder with any local HTTP server.

```bash
cd haryana-waste-database
python -m http.server 8080
```

Then open `http://localhost:8080`.

It can also be hosted with GitHub Pages or any static hosting service.

## How manual editing works

The seed records are stored in `data.js`. The web app copies them into browser localStorage on first run. Any Add/Edit/Delete operation is saved locally in that browser.

For a permanent GitHub update:

1. Use **Export JSON** in the app.
2. Review the exported records.
3. Replace or merge the corresponding records in `data.js` and commit the change.

This design avoids putting a GitHub access token in a browser application.

## Database fields

- `district`
- `city`
- `industrialArea`
- `industries`
- `waste`
- `wasteType`
- `hazardous`
- `buyerUse`
- `opportunity`
- `priority`
- `verification`
- `notes`
- `source`

## Important compliance note

A material having resale value does not automatically mean it may be handled as ordinary scrap. Used oil, e-waste, batteries, biomedical waste, chemical residues, plating/paint sludge and other hazardous wastes can require registrations, authorizations and movement through authorized handlers/recyclers. Confirm the current CPCB/HSPCB rules before purchasing, transporting, storing or processing regulated material.

HSPCB e-waste information: https://hspcb.gov.in/page/e-waste

Haryana MSME cluster directory: https://msme.haryana.gov.in/clusters/

## Data quality

The database is a business-development starting point, not a regulatory inventory of every factory. Entries marked **Official cluster** are based on publicly listed cluster information. Entries marked **Regional lead** or **Needs verification** are useful targets for field research and should be confirmed before commercial decisions.

## Next expansion

The data model is designed to later add factory-level fields such as:

- company name
- exact address / GPS
- contact person
- phone / email
- monthly waste quantity
- current buyer
- current buying price
- target purchase price
- target selling price
- pickup/delivered basis
- minimum quantity
- moisture / FFA / contamination limits
- payment terms
- licence/authorization requirement
- distance to buyer
- estimated transport cost
- expected margin per kg
- estimated monthly profit
- last verified date
