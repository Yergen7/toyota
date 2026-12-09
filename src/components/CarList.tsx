import { cars } from "../data/cars";
import CarCard from "./CarCard";

// Список всех автомобилей.
// Вместо 5 одинаковых кусков разметки используем map():
// для каждой машины из массива создаём одну карточку.
function CarList() {
  return (
    <section className="section" id="catalog">
      <h2 className="section__title">Наши автомобили</h2>

      <div className="car-list">
        {cars.map((car) => (
          // key помогает React отличать элементы списка друг от друга
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}

export default CarList;
