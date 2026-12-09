// Тип кузова: только эти три значения, любое другое TypeScript не пропустит.
export type CarCategory = "sedan" | "crossover" | "suv";

// Что выбрано в фильтре по кузову: одна из категорий или "all" (показать все).
export type CategoryFilter = CarCategory | "all";

// Порядок сортировки по цене.
export type SortOrder = "default" | "price-asc";

// Интерфейс описывает, какие данные есть у одного автомобиля.
// TypeScript будет следить, чтобы у каждой машины были все эти поля.
export interface Car {
  id: number;          // уникальный номер (нужен React для списка — свойство key)
  brand: string;       // марка, например "Toyota"
  model: string;       // модель, например "Corolla"
  category: CarCategory; // тип кузова: седан, кроссовер или внедорожник
  isNew: boolean;      // true — новинка (показываем в разделе «Новинки»)
  price: number;       // цена «от», в тенге (число, форматируем при выводе)
  color: string;       // название цвета для людей
  colorHex: string;    // код цвета для кружка-образца
  image: string;       // путь к картинке из папки public
  description: string; // короткое описание — показываем по кнопке «Подробнее»
}
