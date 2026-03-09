export default function PetFilters({filterMode, setFilterMode}) {
    return (
        <div className="filters">
            <div className="filters__group" role="group" aria-label="Фільтр">
                <button
                    className={`filters__chip ${filterMode === 'all' ? 'is-active' : ''}`}
                    type="button"
                    onClick={() => setFilterMode('all')}
                >
                    Усі
                </button>
                <button
                    className={`filters__chip ${filterMode === 'liked' ? 'is-active' : ''}`}
                    type="button"
                    onClick={() => setFilterMode('liked')}
                >
                    Улюблені
                </button>
                <button
                    className={`filters__chip ${filterMode === 'unliked' ? 'is-active' : ''}`}
                    type="button"
                    onClick={() => setFilterMode('unliked')}
                >
                    Необрані
                </button>
            </div>
        </div>
    );
}