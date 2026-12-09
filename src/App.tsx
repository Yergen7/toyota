import { useState } from "react";
import "./App.css";
import { cars } from "./data/cars";
import type { CategoryFilter, SortOrder } from "./types/car";
import Header from "./components/Header";
import Filter from "./components/Filter";
import CarList from "./components/CarList";
import About from "./components/About";
import Footer from "./components/Footer";

// Главный компонент: хранит выбор фильтра и собирает страницу из частей.
function App() {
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
      <Header />
      <main className="container">
        <Filter
          category={category}
          sort={sort}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />
        <CarList cars={visibleCars} />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
