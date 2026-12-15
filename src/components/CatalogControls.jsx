export default function CatalogControls({
    search,
    category,
    sort,
    onSearchChange,
    onCategoryChange,
    onSortChange,
}) {
    return (
        <div className="catalog-controls">
            <div className="form-field">
                <label htmlFor="search-input">Поиск</label>
                <input
                    id="search-input"
                    type="search"
                    placeholder="Название товара..."
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                />
            </div>

            <div className="form-field">
                <label htmlFor="filter-category">Категория</label>
                <select
                    id="filter-category"
                    value={category}
                    onChange={(event) => onCategoryChange(event.target.value)}
                >
                    <option value="all">Все категории</option>
                    <option value="Хит">Хиты</option>
                    <option value="Новинка">Новинки</option>
                    <option value="none">Без категории</option>
                </select>
            </div>

            <div className="form-field">
                <label htmlFor="sort-select">Сортировка</label>
                <select
                    id="sort-select"
                    value={sort}
                    onChange={(event) => onSortChange(event.target.value)}
                >
                    <option value="default">По умолчанию</option>
                    <option value="price-asc">Сначала дешевые</option>
                    <option value="price-desc">Сначала дорогие</option>
                    <option value="title">По алфавиту</option>
                </select>
            </div>
        </div>
    );
}