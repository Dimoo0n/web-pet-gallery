import PetCard from './PetCard.jsx';
import PetFilters from './PetFilters.jsx';
import catPhoto from "../assets/cat.svg";
import dogPhoto from "../assets/dog.svg";
import parrotPhoto from "../assets/parrot.svg";
import rabbitPhoto from "../assets/rabbit.svg";
import turtlePhoto from "../assets/turtle.svg";
import hamsterPhoto from "../assets/hamster.svg";


export default function PetGallery() {
    const pets = [
        {
            id: 1,
            name: 'Мурчик',
            species: 'Кіт',
            age: 3,
            photo: catPhoto,
            liked: false,
        },
        {
            id: 2,
            name: 'Боня',
            species: 'Собака',
            age: 5,
            photo: dogPhoto,
            liked: true,
        },
        {
            id: 3,
            name: 'Рікі',
            species: 'Папуга',
            age: 2,
            photo: parrotPhoto,
            liked: false,
        },
        {
            id: 4,
            name: 'Луна',
            species: 'Кролик',
            age: 1,
            photo: rabbitPhoto,
            liked: false,
        },
        {
            id: 5,
            name: 'Шеллі',
            species: 'Черепаха',
            age: 7,
            photo: turtlePhoto,
            liked: true,
        },
        {
            id: 6,
            name: 'Чип',
            species: 'Хомʼяк',
            age: 1,
            photo: hamsterPhoto,
            liked: false,
        },
    ];
    return (
        <section className="gallery">
            <div className="gallery__intro">
                <h2>Колекція домашніх улюбленців</h2>
                <p>Обирайте вид, сортуйте та відмічайте улюбленців кнопкою Like.</p>
            </div>
            <PetFilters />
            <ul className="pet-grid" role="list">
                {pets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} />
                ))}
            </ul>
        </section>
    );
}
