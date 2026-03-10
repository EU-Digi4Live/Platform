import { Link } from 'react-router-dom';
import type { Animal } from '../types/aas';

interface AnimalCardProps {
  animal: Animal;
}

export default function AnimalCard({ animal }: AnimalCardProps) {
  return (
    <Link
      to={`/animal/${encodeURIComponent(animal.euCode)}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-teal-dark">{animal.name}</h3>
          <span className="text-xs bg-cyan-light text-teal px-2 py-1 rounded-full font-medium">
            {animal.primaryBreedName}
          </span>
        </div>
        <div className="space-y-1 text-sm text-gray-600">
          <div className="flex justify-between">
            <span className="text-gray-400">EU identifier</span>
            <span className="font-mono text-xs">{animal.euCode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Gender</span>
            <span>{animal.gender}</span>
          </div>
        </div>
      </div>
      <div className="px-5 py-2 bg-gray-50 text-xs text-cyan font-medium flex items-center justify-end gap-1">
        View DPP
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
