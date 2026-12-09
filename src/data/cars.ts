import type { Car } from "../types/car";

// Массив из 5 автомобилей. Разметку карточек мы НЕ копируем вручную —
// компонент CarList пройдёт по этому массиву через map().
// Цены указаны в тенге (минимальная цена — «от»).
export const cars: Car[] = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla",
    category: "sedan",
    price: 14500000,
    color: "Белый",
    colorHex: "#f4f4f4",
    image: "/cars/corolla.svg",
    description: "Надёжный компактный седан для города: экономичный и простой в обслуживании.",
  },
  {
    id: 2,
    brand: "Toyota",
    model: "Camry",
    category: "sedan",
    price: 18500000,
    color: "Чёрный",
    colorHex: "#1f2328",
    image: "/cars/camry.svg",
    description: "Просторный седан бизнес-класса с мягкой подвеской и комфортным салоном.",
  },
  {
    id: 3,
    brand: "Toyota",
    model: "RAV4",
    category: "crossover",
    price: 19500000,
    color: "Синий",
    colorHex: "#2c5aa0",
    image: "/cars/rav4.svg",
    description: "Популярный городской кроссовер с полным приводом и большим багажником.",
  },
  {
    id: 4,
    brand: "Toyota",
    model: "Land Cruiser 250",
    category: "suv",
    price: 29500000,
    color: "Зелёный",
    colorHex: "#2f4a3a",
    image: "/cars/land-cruiser-250.svg",
    description: "Рамный внедорожник для любой дороги и бездорожья, знаменитый запасом прочности.",
  },
  {
    id: 5,
    brand: "Toyota",
    model: "Hilux",
    category: "suv",
    price: 28500000,
    color: "Серебристый",
    colorHex: "#b8c0c8",
    image: "/cars/hilux.svg",
    description: "Выносливый пикап для работы и путешествий: большой кузов и высокая проходимость.",
  },
];
