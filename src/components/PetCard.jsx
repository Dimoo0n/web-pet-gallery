export default function PetCard({ pet, setPets}) {
    const handleToggleLike = (petId) => {
        setPets((prevPets) =>
            prevPets.map((pet) =>
                pet.id === petId ? { ...pet, liked: !pet.liked } : pet
            )
        );
    };

    return (
        <li className="pet-card">
            <div className="pet-card__media">
                <img src={pet.photo} alt="No image" loading="lazy" />
            </div>
            <div className="pet-card__body">
                <div>
                    <h3 className="pet-card__name">{pet.name}</h3>
                    <p className="pet-card__meta">
                        {pet.species} · {pet.age} років
                    </p>
                </div>
                <button
                    className={`pet-card__like ${pet.liked ? 'is-liked' : ''}`}
                    type="button"
                    aria-pressed={pet.liked}
                    onClick={() => handleToggleLike(pet.id)}
                >
                    {pet.liked ? 'Liked' : 'Like'}
                </button>
            </div>
        </li>
    );
}