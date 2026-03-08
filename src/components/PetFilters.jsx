export default function PetFilters() {
    return (
        <div className="filters">
            <label className="filters__field">
                Сортування
                <select value="Фільтр">
                    <option value="name-asc">Імʼя: A → Я</option>
                    <option value="name-desc">Імʼя: Я → A</option>
                    <option value="age-asc">Вік: молодші</option>
                    <option value="age-desc">Вік: старші</option>
                </select>
            </label>
        </div>
    );
}