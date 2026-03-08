import PetGallery from "./PetGallery.jsx";

export default function Main({ pets, setPets}) {
    return (
        <main className="main">
                <PetGallery pets={pets} setPets={setPets}/>
        </main>
    );
}