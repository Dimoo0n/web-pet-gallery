import PetCard from './PetCard.jsx';
import PetFilters from './PetFilters.jsx';
import AddPetForm from './AddPetForm.jsx';

export default function PetGallery({pets, setPets, filterMode, setFilterMode, addPet}) {
    const visiblePets = pets.filter((t) => {
        if (filterMode === 'liked') return t.liked;
        if (filterMode === 'unliked') return !t.liked;
        return true;
    });

    return (
        <section className="gallery">
            <div className="gallery__intro">
                <h2>Колекція домашніх улюбленців</h2>
                <p>Обирайте вид, сортуйте та відмічайте улюбленців кнопкою Like.</p>
            </div>
            <AddPetForm addPet={addPet} />
            <PetFilters filterMode={filterMode} setFilterMode={setFilterMode}/>
            {visiblePets.length === 0 ? (
                <div className="gallery__empty">
                    <p>Немає улюбленців для вибраного режиму.</p>
                </div>
            ) : (<ul className="pet-grid" role="list">
                {visiblePets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} setPets={setPets} />
                ))}
            </ul>)}
        </section>
    );
}
