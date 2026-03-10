import type { AasSubmodel, AasSubmodelElement, Animal } from '../types/aas';
import { mockSubmodelResponse } from '../data/mockData';
import { getBreedName } from '../data/breedCodes';

function getProperty(elements: AasSubmodelElement[], idShort: string): string | undefined {
  const el = elements.find(e => e.idShort === idShort);
  if (el && el.modelType === 'Property') {
    return el.value;
  }
  return undefined;
}

function getEntityProperty(elements: AasSubmodelElement[], entityIdShort: string, propIdShort: string): string | undefined {
  const entity = elements.find(e => e.modelType === 'Entity' && e.idShort === entityIdShort);
  if (entity && entity.modelType === 'Entity') {
    const prop = entity.statements.find(s => s.idShort === propIdShort);
    if (prop) return prop.value;
  }
  return undefined;
}

function parseSubmodel(submodel: AasSubmodel): Animal {
  const elements = submodel.submodelElements;
  const euCode = getEntityProperty(elements, 'AnimalId', 'Id') || '';
  const breedCode = getEntityProperty(elements, 'primaryBreed', 'id') || '';

  return {
    euCode,
    name: getProperty(elements, 'Name') || '',
    gender: getProperty(elements, 'Gender') || '',
    primaryBreedCode: breedCode,
    primaryBreedName: getBreedName(breedCode),
    productionPurpose: getProperty(elements, 'ProductionPurpose'),
    birthDate: getProperty(elements, 'BirthDate'),
    exitDate: getProperty(elements, 'ExitDate'),
    birthCountry: getProperty(elements, 'BirthCountry'),
  };
}

export function getAnimals(): Animal[] {
  return mockSubmodelResponse.result
    .filter(sub => sub.kind === 'Instance')
    .map(parseSubmodel);
}

export function getAnimalByEuCode(euCode: string): Animal | undefined {
  return getAnimals().find(a => a.euCode === euCode);
}
