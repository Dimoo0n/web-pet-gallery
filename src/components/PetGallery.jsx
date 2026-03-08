import PetCard from './PetCard.jsx';
import PetFilters from './PetFilters.jsx';


export default function PetGallery({pets, setPets}) {
    return (
        <section className="gallery">
            <div className="gallery__intro">
                <h2>Колекція домашніх улюбленців</h2>
                <p>Обирайте вид, сортуйте та відмічайте улюбленців кнопкою Like.</p>
            </div>
            <PetFilters />
            <ul className="pet-grid" role="list">
                {pets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} setPets={setPets} />
                ))}
            </ul>
        </section>
    );
}
