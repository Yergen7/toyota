# Toyota Автосалон

Учебное FullStack-приложение: каталог из 5 автомобилей Toyota
(Corolla, Camry, RAV4, Land Cruiser 250, Hilux).

**Технологии:** React · Vite · TypeScript · Cloudflare Vite Plugin · Cloudflare Workers (Static Assets).

## Что умеет приложение

- показывает 5 автомобилей: марка и модель, цена, цвет, изображение;
- кнопка «Подробнее» раскрывает описание машины;
- карточки строятся из массива через `map()` — разметка не дублируется;
- адаптивный дизайн: 1 колонка на телефоне, несколько на компьютере.

## Структура

```
src/
  types.ts              интерфейс Car и типы фильтра
  data/
    cars.ts             массив из 5 автомобилей
    hours.ts            график работы
  components/
    Header.tsx          шапка и меню
    Section.tsx         раздел: заголовок title + содержимое children
    AllCars.tsx         раздел «Все машины»: фильтр и список
    HoursPage.tsx       страница «Время работы» (/hours)
    Filter.tsx          фильтр по кузову и сортировка по цене
    CarList.tsx         список карточек (map)
    CarCard.tsx         одна карточка
    About.tsx           блок «О салоне» (показывается внутри Footer)
    Footer.tsx          подвал сайта: «О салоне» и копирайт
  App.tsx               собирает страницу: Header, три раздела (Новинки, Все машины,
                        Дороже 20 млн), Footer
public/cars/*.svg       изображения автомобилей
worker/index.ts         Cloudflare Worker (отдаёт статику)
wrangler.jsonc          настройки Cloudflare
```

## Команды

```bash
npm install       # установить зависимости
npm run dev       # запустить локально (http://localhost:5173)
npm run build     # собрать проект в папку dist
npm run preview   # собрать и посмотреть результат
npm run deploy    # ручной деплой (для CI/CD не нужен)
```

## Публикация (CI/CD)

Репозиторий подключён к Cloudflare Workers Builds. После каждого `git push`
в ветку `main` Cloudflare сам выполняет `npm run build` и публикует новую версию.

| Параметр | Значение |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Production branch | `main` |

> Секреты (токены, пароли) в репозиторий не добавляются: файлы `.env*` и `.dev.vars*` внесены в `.gitignore`.
