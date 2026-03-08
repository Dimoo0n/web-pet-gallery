import PetList from "./PetGallery.jsx";

export default function Main({ pets }) {
    return (
        <main className="main">
                <PetList pets={pets}/>
        </main>
    );
}