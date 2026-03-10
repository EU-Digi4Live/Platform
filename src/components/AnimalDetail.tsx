import { useParams, Link } from 'react-router-dom';
import { getAnimalByEuCode } from '../services/animalService';
import BasicInfoSection from './BasicInfoSection';
import CarbonFootprintSection from './CarbonFootprintSection';

export default function AnimalDetail() {
  const { euCode } = useParams<{ euCode: string }>();
  const animal = euCode ? getAnimalByEuCode(decodeURIComponent(euCode)) : undefined;

  if (!animal) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-500 mb-4">Animal not found.</p>
        <Link to="/" className="text-cyan hover:underline">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-teal hover:text-cyan mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to all animals
      </Link>

      <h1 className="text-2xl font-bold text-teal-dark mb-2">
        Digital Product Passport for Cattle
      </h1>
      <p className="text-gray-500 text-sm mb-8">
        DPP for <span className="font-semibold text-teal">{animal.name}</span> ({animal.euCode})
      </p>

      <div className="space-y-6">
        <BasicInfoSection animal={animal} />
        <CarbonFootprintSection />
      </div>
    </div>
  );
}
