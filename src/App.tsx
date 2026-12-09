import "./App.css";
import { cars } from "./data/cars";
import Header from "./components/Header";
import Section from "./components/Section";
import CarList from "./components/CarList";
import AllCars from "./components/AllCars";
import HoursPage from "./components/HoursPage";
import Footer from "./components/Footer";

// Порог для раздела «Дороже 20 млн» (в тенге)
const EXPENSIVE_FROM = 20_000_000;

// Готовим списки для разделов один раз: исходный массив cars не меняется.
const newCars = cars.filter((car) => car.isNew);
const expensiveCars = cars.filter((car) => car.price > EXPENSIVE_FROM);

// App собирает страницу из готовых компонентов: шапка, разделы, подвал.
// Какую страницу показать, решаем по адресу — роутер-библиотеку не подключаем.
function App() {
  // Адрес без лишнего слэша в конце: "/hours/" -> "/hours", "/" остаётся "/"
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <>
      <Header path={path} />

      {path === "/hours" ? (
        <HoursPage />
      ) : (
        <main className="container">
          <Section title="Новинки">
            <CarList cars={newCars} />
          </Section>

          <Section title="Все машины">
            <AllCars />
          </Section>

          <Section title="Дороже 20 млн">
            <CarList cars={expensiveCars} />
          </Section>
        </main>
      )}

      <Footer />
    </>
  );
}

export default App;
