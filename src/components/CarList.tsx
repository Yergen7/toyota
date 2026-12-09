import type { Car } from "../types/car";
import CarCard from "./CarCard";

// Теперь список получает машины от родителя (уже отфильтрованные и отсортированные).
interface CarListProps {
  cars: Car[];
}

// Список автомобилей.
// Вместо одинаковых кусков разметки используем map():
// для каждой машины из массива создаём одну карточку.
function CarList({ cars }: CarListProps) {
  return (
    <section className="section" id="catalog">
      <h2 className="section__title">Наши автомобили</h2>

      {/* Если фильтр ничего не нашёл — сообщаем об этом */}
      {cars.length === 0 ? (
        <p className="empty">Автомобили не найдены.</p>
      ) : (
        <div className="car-list">
          {cars.map((car) => (
            // key помогает React отличать элементы списка друг от друга
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CarList;
