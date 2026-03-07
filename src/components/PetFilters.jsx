export default function PetFilters({ speciesOptions, speciesValue, sortValue, onSpeciesChange, onSortChange }) {
    return (
        <div className="filters">
            <label className="filters__field">
                Вид
                <select value={speciesValue} onChange={(event) => onSpeciesChange(event.target.value)}>
                    {speciesOptions.map((species) => (
                        <option key={species} value={species}>
                            {species}
                        </option>
                    ))}
                </select>
            </label>
            <label className="filters__field">
                Сортування
                <select value={sortValue} onChange={(event) => onSortChange(event.target.value)}>
                    <option value="name-asc">Імʼя: A → Я</option>
                    <option value="name-desc">Імʼя: Я → A</option>
                    <option value="age-asc">Вік: молодші</option>
                    <option value="age-desc">Вік: старші</option>
                </select>
            </label>
        </div>
    );
}