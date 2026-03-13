# Digi4Live - Digital Product Passport for Cattle

A consumer-facing frontend for viewing Digital Product Passports (DPP) of cattle, built for the [Digi4Live](https://www.digi4live.eu/) project.

## Features

- Browse all registered animals in a card grid
- Search by EU code, name, or breed (code or full name)
- View detailed DPP for each animal: EU identifier, name, gender, breed, production purpose, birth/exit dates, birth country
- Carbon footprint section (placeholder for future GHG emissions data)
- Responsive design (mobile + desktop)
- ICAR breed code decoding (e.g. HOL -> Holstein, RDC -> Red Dairy Cattle)

## Tech Stack

- React + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm

### Install & Run

```bash
cd dpp-cattle
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Project Structure

```
src/
  types/aas.ts              # TypeScript types for AAS submodel data
  data/mockData.ts           # Sample animal data (5 cows from AAS server)
  data/breedCodes.ts         # ICAR breed-3 code to name mapping
  services/animalService.ts  # Data access layer (mock data, swap for API later)
  utils/formatters.ts        # Date formatting helpers
  components/
    Header.tsx               # Digi4Live branding header
    SearchBar.tsx            # Search input
    AnimalList.tsx           # List page with search + card grid
    AnimalCard.tsx           # Summary card for one animal
    AnimalDetail.tsx         # Full DPP detail page
    BasicInfoSection.tsx     # Basic info card (EU code, name, breed, etc.)
    CarbonFootprintSection.tsx  # Placeholder for emissions data
```

## Data Source

Currently uses mock data from the AAS (Asset Administration Shell) server response. The data follows the `AnimalInformation` semantic model (`urn:samm:fi.luke.esmf:1.0.0#AnimalInformation`).

To connect to a real AAS server, update `src/services/animalService.ts` to fetch from the API endpoint instead of importing `mockData.ts`.

## Sample Animals

| Name | EU Code | Breed |
|------|---------|-------|
| Samurai | FI000013587939 | Holstein |
| Salakka | FI000013587945 | Holstein |
| Saappi | FI000013587947 | Red Dairy Cattle |
| Soulsister | FI000013587950 | Red Dairy Cattle |
| Sosuli | FI000013587955 | Holstein |
