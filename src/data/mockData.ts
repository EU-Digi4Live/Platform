import type { AasSubmodelResponse } from '../types/aas';

export const mockSubmodelResponse: AasSubmodelResponse = {
  paging_metadata: {
    cursor: "dXJuOmx1a2U6ZHBwLmNhdHRsZTphbmltYWxpbmZvcm1hdGlvbjoxOjA6MA"
  },
  result: [
    {
      modelType: "Submodel",
      kind: "Instance",
      semanticId: {
        keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#AnimalInformation" }],
        type: "ModelReference"
      },
      id: "urn:luke:dpp.cattle:animalinformation:1.0.0#FI000013587939",
      displayName: [{ language: "en", text: "animal information" }],
      idShort: "AnimalInformation",
      submodelElements: [
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "GlobalReference", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ExternalReference" }, value: "FI000013587939", valueType: "xs:string", displayName: [{ language: "en", text: "id" }], idShort: "Id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "EU code", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "animal id" }],
          idShort: "AnimalId"
        },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#gender" }], type: "ModelReference" }, value: "Female", valueType: "xs:string", idShort: "Gender" },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#name" }], type: "ModelReference" }, value: "Samurai", valueType: "xs:string", idShort: "Name" },
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ModelReference" }, value: "HOL", valueType: "xs:string", idShort: "id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "icar.breed-3", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "primary breed" }],
          idShort: "primaryBreed"
        }
      ]
    },
    {
      modelType: "Submodel",
      kind: "Instance",
      semanticId: {
        keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#AnimalInformation" }],
        type: "ModelReference"
      },
      id: "urn:luke:dpp.cattle:animalinformation:1.0.0#FI000013587945",
      displayName: [{ language: "en", text: "animal information" }],
      idShort: "AnimalInformation",
      submodelElements: [
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "GlobalReference", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ExternalReference" }, value: "FI000013587945", valueType: "xs:string", displayName: [{ language: "en", text: "id" }], idShort: "Id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "EU code", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "animal id" }],
          idShort: "AnimalId"
        },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#gender" }], type: "ModelReference" }, value: "Female", valueType: "xs:string", idShort: "Gender" },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#name" }], type: "ModelReference" }, value: "Salakka", valueType: "xs:string", idShort: "Name" },
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ModelReference" }, value: "HOL", valueType: "xs:string", idShort: "id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "icar.breed-3", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "primary breed" }],
          idShort: "primaryBreed"
        }
      ]
    },
    {
      modelType: "Submodel",
      kind: "Instance",
      semanticId: {
        keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#AnimalInformation" }],
        type: "ModelReference"
      },
      id: "urn:luke:dpp.cattle:animalinformation:1.0.0#FI000013587947",
      displayName: [{ language: "en", text: "animal information" }],
      idShort: "AnimalInformation",
      submodelElements: [
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "GlobalReference", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ExternalReference" }, value: "FI000013587947", valueType: "xs:string", displayName: [{ language: "en", text: "id" }], idShort: "Id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "EU code", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "animal id" }],
          idShort: "AnimalId"
        },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#gender" }], type: "ModelReference" }, value: "Female", valueType: "xs:string", idShort: "Gender" },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#name" }], type: "ModelReference" }, value: "Saappi", valueType: "xs:string", idShort: "Name" },
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ModelReference" }, value: "RDC", valueType: "xs:string", idShort: "id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "icar.breed-3", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "primary breed" }],
          idShort: "primaryBreed"
        }
      ]
    },
    {
      modelType: "Submodel",
      kind: "Instance",
      semanticId: {
        keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#AnimalInformation" }],
        type: "ModelReference"
      },
      id: "urn:luke:dpp.cattle:animalinformation:1.0.0#FI000013587950",
      displayName: [{ language: "en", text: "animal information" }],
      idShort: "AnimalInformation",
      submodelElements: [
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "GlobalReference", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ExternalReference" }, value: "FI000013587950", valueType: "xs:string", displayName: [{ language: "en", text: "id" }], idShort: "Id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "EU code", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "animal id" }],
          idShort: "AnimalId"
        },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#gender" }], type: "ModelReference" }, value: "Female", valueType: "xs:string", idShort: "Gender" },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#name" }], type: "ModelReference" }, value: "Soulsister", valueType: "xs:string", idShort: "Name" },
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ModelReference" }, value: "RDC", valueType: "xs:string", idShort: "id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "icar.breed-3", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "primary breed" }],
          idShort: "primaryBreed"
        }
      ]
    },
    {
      modelType: "Submodel",
      kind: "Instance",
      semanticId: {
        keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#AnimalInformation" }],
        type: "ModelReference"
      },
      id: "urn:luke:dpp.cattle:animalinformation:1.0.0#FI000013587955",
      displayName: [{ language: "en", text: "animal information" }],
      idShort: "AnimalInformation",
      submodelElements: [
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "GlobalReference", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ExternalReference" }, value: "FI000013587955", valueType: "xs:string", displayName: [{ language: "en", text: "id" }], idShort: "Id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "EU code", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "animal id" }],
          idShort: "AnimalId"
        },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#gender" }], type: "ModelReference" }, value: "Female", valueType: "xs:string", idShort: "Gender" },
        { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#name" }], type: "ModelReference" }, value: "Sosuli", valueType: "xs:string", idShort: "Name" },
        {
          modelType: "Entity",
          entityType: "SelfManagedEntity",
          statements: [
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#id" }], type: "ModelReference" }, value: "HOL", valueType: "xs:string", idShort: "id" },
            { modelType: "Property", semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#scheme" }], type: "ModelReference" }, value: "icar.breed-3", valueType: "xs:string", idShort: "scheme" }
          ],
          semanticId: { keys: [{ type: "ConceptDescription", value: "urn:samm:fi.luke.esmf:1.0.0#Identifier" }], type: "ModelReference" },
          displayName: [{ language: "en", text: "primary breed" }],
          idShort: "primaryBreed"
        }
      ]
    }
  ]
};
