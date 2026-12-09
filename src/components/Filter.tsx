import type { CategoryFilter, SortOrder } from "../types/car";

// Кнопки типов кузова. "all" — показать все машины.
const categoryButtons: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "sedan", label: "Седан" },
  { value: "crossover", label: "Кроссовер" },
  { value: "suv", label: "Внедорожник" },
];

// Filter сам ничего не хранит: текущий выбор приходит от родителя (App),
// а при клике мы вызываем функции onCategoryChange / onSortChange.
interface FilterProps {
  category: CategoryFilter;
  sort: SortOrder;
  onCategoryChange: (category: CategoryFilter) => void;
  onSortChange: (sort: SortOrder) => void;
}

function Filter({ category, sort, onCategoryChange, onSortChange }: FilterProps) {
  return (
    <div className="filter">
      {/* Фильтр по типу кузова */}
      <div className="filter__group" role="group" aria-label="Тип кузова">
        {categoryButtons.map((item) => (
          <button
            key={item.value}
            type="button"
            className={
              category === item.value
                ? "filter__button filter__button--active"
                : "filter__button"
            }
            aria-pressed={category === item.value}
            onClick={() => onCategoryChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Сортировка по цене */}
      <label className="filter__sort">
        Сортировка:
        <select
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOrder)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">От дешёвых к дорогим</option>
        </select>
      </label>
    </div>
  );
}

export default Filter;
