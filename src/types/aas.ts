export interface AasKey {
  type: string;
  value: string;
}

export interface AasReference {
  keys: AasKey[];
  type: string;
}

export interface AasDisplayName {
  language: string;
  text: string;
}

export interface AasProperty {
  modelType: 'Property';
  semanticId?: AasReference;
  value?: string;
  valueType: string;
  displayName?: AasDisplayName[];
  idShort: string;
}

export interface AasEntity {
  modelType: 'Entity';
  entityType: string;
  statements: AasProperty[];
  semanticId?: AasReference;
  displayName?: AasDisplayName[];
  idShort: string;
}

export type AasSubmodelElement = AasProperty | AasEntity;

export interface AasSubmodel {
  modelType: 'Submodel';
  kind: 'Instance' | 'Template';
  semanticId?: AasReference;
  id: string;
  displayName?: AasDisplayName[];
  idShort: string;
  submodelElements: AasSubmodelElement[];
}

export interface AasSubmodelResponse {
  paging_metadata: {
    cursor?: string;
  };
  result: AasSubmodel[];
}

// Parsed animal for display
export interface Animal {
  euCode: string;
  name: string;
  gender: string;
  primaryBreedCode: string;
  primaryBreedName: string;
  productionPurpose?: string;
  birthDate?: string;
  exitDate?: string;
  birthCountry?: string;
}
