import PetData from '../data/pet.js';

export default function Header() {
    return (
        <header className="header">
            <div>
                <p className="header__label">PetGallery</p>
                <h1 className="header__title">Колекція домашніх улюбленців</h1>
            </div>
            <div className="header__badge" aria-hidden="true">
                {PetData.length} улюбленців
            </div>
        </header>
    );
}