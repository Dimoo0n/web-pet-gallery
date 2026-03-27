import PetGallery from "./PetGallery.jsx";

export default function Main({ pets, setPets, filterMode, setFilterMode, addPet}) {
    return (
        <main className="main">
                <PetGallery
                    pets={pets}
                    setPets={setPets}
                    filterMode={filterMode}
                    setFilterMode={setFilterMode}
                    addPet={addPet}
                />
        </main>
    );
}