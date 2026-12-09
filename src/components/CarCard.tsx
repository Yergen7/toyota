import { useState } from "react";
import type { Car } from "../types/car";

// Props — это «параметры» компонента. Родитель (CarList) передаёт сюда одну машину.
interface CarCardProps {
  car: Car;
}

// Форматируем число в цену: 14500000 -> "от 14 500 000 тг"
function formatPrice(price: number): string {
  // toLocaleString("ru-RU") ставит пробелы между разрядами
  return `от ${price.toLocaleString("ru-RU")} тг`;
}

// Карточка ОДНОГО автомобиля.
function CarCard({ car }: CarCardProps) {
  // Состояние: открыто ли подробное описание. По умолчанию — закрыто.
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="car-card">
      <img
        className="car-card__image"
        src={car.image}
        alt={`${car.brand} ${car.model}`}
        loading="lazy"
      />

      <div className="car-card__body">
        <h3 className="car-card__title">
          {car.brand} {car.model}
        </h3>

        <p className="car-card__price">{formatPrice(car.price)}</p>

        <p className="car-card__color">
          {/* Кружок с цветом машины */}
          <span
            className="car-card__swatch"
            style={{ backgroundColor: car.colorHex }}
            aria-hidden="true"
          />
          Цвет: {car.color}
        </p>

        {/* Описание показываем только когда isOpen === true */}
        {isOpen && <p className="car-card__description">{car.description}</p>}

        <button
          className="button"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Скрыть" : "Подробнее"}
        </button>
      </div>
    </article>
  );
}

export default CarCard;
