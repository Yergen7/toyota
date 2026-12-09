import { useState } from "react";
import { cars } from "../data/cars";
import type { CategoryFilter, SortOrder } from "../types";
import Filter from "./Filter";
import CarList from "./CarList";

// Содержимое раздела «Все машины»: фильтр и список с учётом фильтра.
// Заголовок раздела рисует Section, который оборачивает этот компонент в App.
function AllCars() {
  // Состояние фильтра: какой кузов выбран и как сортируем
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [sort, setSort] = useState<SortOrder>("default");

  // 1) оставляем только нужный тип кузова
  const filteredCars =
    category === "all" ? cars : cars.filter((car) => car.category === category);

  // 2) при необходимости сортируем от дешёвых к дорогим.
  // [...filteredCars] — копия массива, чтобы не менять исходный.
  const visibleCars =
    sort === "price-asc"
      ? [...filteredCars].sort((a, b) => a.price - b.price)
      : filteredCars;

  return (
    <>
      <Filter
        category={category}
        sort={sort}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />
      <CarList cars={visibleCars} />
    </>
  );
}

export default AllCars;
