import type { Animal } from '../types/aas';
import { formatDate } from '../utils/formatters';

interface BasicInfoSectionProps {
  animal: Animal;
}

function InfoRow({ label, value }: { label: string; value: string | undefined }) {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-500 text-sm">{label}</span>
      <span className="text-sm font-medium text-gray-800">{value}</span>
    </div>
  );
}

export default function BasicInfoSection({ animal }: BasicInfoSectionProps) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 bg-cyan-light flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-cyan/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 14c3.314 0 6-1.343 6-3s-2.686-3-6-3-6 1.343-6 3 2.686 3 6 3zm0 0v4m-4-2c0 1.105 1.79 2 4 2s4-.895 4-2" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-teal">Basic Information</h2>
      </div>
      <div className="px-5 py-2">
        <InfoRow label="EU identifier" value={animal.euCode} />
        <InfoRow label="Name" value={animal.name} />
        <InfoRow label="Gender" value={animal.gender} />
        <InfoRow label="Breed" value={animal.primaryBreedName} />
        <InfoRow label="Use" value={animal.productionPurpose} />
        <InfoRow label="Birth date" value={formatDate(animal.birthDate)} />
        <InfoRow label="Exit date" value={formatDate(animal.exitDate)} />
        <InfoRow label="Birth country" value={animal.birthCountry} />
      </div>
    </section>
  );
}
