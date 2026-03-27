import { useState } from 'react';

export default function AddPetForm({ addPet }) {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedName = name.trim();
        if (!trimmedName) return;

        const parsedAge = age.trim() ? Number(age) : null;

        addPet({
            name: trimmedName,
            age: Number.isNaN(parsedAge) ? null : parsedAge,
        });

        setName('');
        setAge('');
    };

    return (
        <form className="pet-form" onSubmit={handleSubmit}>
            <div className="pet-form__field">
                <label htmlFor="pet-name">Імʼя улюбленця</label>
                <input
                    id="pet-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Наприклад, Сімба"
                />
            </div>
            <div className="pet-form__field">
                <label htmlFor="pet-age">Вік (років)</label>
                <input
                    id="pet-age"
                    type="number"
                    min="0"
                    step="1"
                    value={age}
                    onChange={(event) => setAge(event.target.value)}
                    placeholder="2"
                />
            </div>
            <button className="pet-form__submit" type="submit">
                Додати улюбленця
            </button>
        </form>
    );
}
