import { useState } from 'react';
import { getAnimals } from '../services/animalService';
import AnimalCard from './AnimalCard';
import SearchBar from './SearchBar';

export default function AnimalList() {
  const [search, setSearch] = useState('');
  const animals = getAnimals();

  const filtered = animals.filter((a) => {
    const q = search.toLowerCase();
    return (
      a.euCode.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.primaryBreedCode.toLowerCase().includes(q) ||
      a.primaryBreedName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-teal-dark mb-2">
        Digital Product Passport for Cattle
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Browse registered animals or search by EU code
      </p>

      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p>No animals found matching "{search}"</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((animal) => (
            <AnimalCard key={animal.euCode} animal={animal} />
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 text-center mt-8">
        Showing {filtered.length} of {animals.length} animals
      </p>
    </div>
  );
}
