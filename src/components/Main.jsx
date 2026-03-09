import PetGallery from "./PetGallery.jsx";

export default function Main({ pets, setPets, filterMode, setFilterMode}) {
    return (
        <main className="main">
                <PetGallery pets={pets} setPets={setPets} filterMode={filterMode} setFilterMode={setFilterMode}/>
        </main>
    );
}