import type { Car } from "../types";
import CarCard from "./CarCard";

// Список получает машины от родителя (их уже отобрали и отсортировали).
// Заголовок раздела рисует компонент Section, поэтому здесь только сами карточки.
interface CarListProps {
  cars: Car[];
}

// Вместо одинаковых кусков разметки используем map():
// для каждой машины из массива создаём одну карточку.
function CarList({ cars }: CarListProps) {
  // Если машин нет — сообщаем об этом
  if (cars.length === 0) {
    return <p className="empty">Автомобили не найдены.</p>;
  }

  return (
    <div className="car-list">
      {cars.map((car) => (
        // key помогает React отличать элементы списка друг от друга
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

export default CarList;
