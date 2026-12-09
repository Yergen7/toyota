import type { Car } from "../types/car";

// Массив из 5 автомобилей. Разметку карточек мы НЕ копируем вручную —
// компонент CarList пройдёт по этому массиву через map().
// Цены условные, для учебного проекта.
export const cars: Car[] = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla",
    price: 22000,
    color: "Белый",
    colorHex: "#f4f4f4",
    image: "/cars/corolla.svg",
    description: "Надёжный компактный седан для города: экономичный и простой в обслуживании.",
  },
  {
    id: 2,
    brand: "Toyota",
    model: "Camry",
    price: 30000,
    color: "Чёрный",
    colorHex: "#1f2328",
    image: "/cars/camry.svg",
    description: "Просторный седан бизнес-класса с мягкой подвеской и комфортным салоном.",
  },
  {
    id: 3,
    brand: "Toyota",
    model: "RAV4",
    price: 34000,
    color: "Синий",
    colorHex: "#2c5aa0",
    image: "/cars/rav4.svg",
    description: "Популярный городской кроссовер с полным приводом и большим багажником.",
  },
  {
    id: 4,
    brand: "Toyota",
    model: "Land Cruiser 250",
    price: 62000,
    color: "Зелёный",
    colorHex: "#2f4a3a",
    image: "/cars/land-cruiser-250.svg",
    description: "Рамный внедорожник для любой дороги и бездорожья, знаменитый запасом прочности.",
  },
  {
    id: 5,
    brand: "Toyota",
    model: "Hilux",
    price: 38000,
    color: "Серебристый",
    colorHex: "#b8c0c8",
    image: "/cars/hilux.svg",
    description: "Выносливый пикап для работы и путешествий: большой кузов и высокая проходимость.",
  },
];
