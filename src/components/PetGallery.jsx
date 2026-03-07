import { useMemo, useState } from 'react';
import PetCard from './PetCard.jsx';
import PetFilters from './PetFilters.jsx';
import petsData from '../data/pet.js';

const sorters = {
    'name-asc': (a, b) => a.name.localeCompare(b.name, 'uk'),
    'name-desc': (a, b) => b.name.localeCompare(a.name, 'uk'),
    'age-asc': (a, b) => a.age - b.age,
    'age-desc': (a, b) => b.age - a.age,
};

export default function PetGallery() {
    const [pets, setPets] = useState(petsData);
    const [speciesFilter, setSpeciesFilter] = useState('Усі');
    const [sortKey, setSortKey] = useState('name-asc');

    const speciesOptions = useMemo(() => {
        const uniqueSpecies = Array.from(new Set(petsData.map((pet) => pet.species)));
        return ['Усі', ...uniqueSpecies];
    }, []);

    const visiblePets = useMemo(() => {
        const filtered = speciesFilter === 'Усі'
            ? pets
            : pets.filter((pet) => pet.species === speciesFilter);

        return [...filtered].sort(sorters[sortKey]);
    }, [pets, speciesFilter, sortKey]);

    const handleToggleLike = (id) => {
        setPets((prev) => prev.map((pet) => (pet.id === id ? { ...pet, liked: !pet.liked } : pet)));
    };

    return (
        <section className="gallery">
            <div className="gallery__intro">
                <h2>Колекція домашніх улюбленців</h2>
                <p>Обирайте вид, сортуйте та відмічайте улюбленців кнопкою Like.</p>
            </div>
            <PetFilters
                speciesOptions={speciesOptions}
                speciesValue={speciesFilter}
                sortValue={sortKey}
                onSpeciesChange={setSpeciesFilter}
                onSortChange={setSortKey}
            />
            <ul className="pet-grid" role="list">
                {visiblePets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} onToggleLike={handleToggleLike} />
                ))}
            </ul>
        </section>
    );
}
