// ICAR breed-3 code mappings
// Reference: https://github.com/adewg/ICAR/blob/dda5aaba6925d49a9783b18e58c421785bc45c61/well-known/icarBreedIdentifierType.md
export const breedCodeMap: Record<string, string> = {
  HOL: 'Holstein',
  RDC: 'Red Dairy Cattle',
  AYR: 'Ayrshire',
  JER: 'Jersey',
  BSW: 'Brown Swiss',
  GUE: 'Guernsey',
  SIM: 'Simmental',
  MON: 'Montbeliarde',
  NOR: 'Normande',
  CHA: 'Charolais',
  LIM: 'Limousin',
  AAN: 'Aberdeen Angus',
  HER: 'Hereford',
  BEL: 'Belgian Blue',
  PIE: 'Piedmontese',
  HIG: 'Highland',
  GAL: 'Galloway',
  DEX: 'Dexter',
  SHO: 'Shorthorn',
  WAG: 'Wagyu',
};

export function getBreedName(code: string): string {
  return breedCodeMap[code] || code;
}
