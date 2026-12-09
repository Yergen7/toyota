import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import HoursPage from "./pages/HoursPage";

// Главный компонент: по адресу в браузере выбирает, какую страницу показать.
// Роутер-библиотеку не подключаем — для двух страниц хватает адреса и ссылок <a>.
function App() {
  // Адрес без лишнего слэша в конце: "/hours/" -> "/hours", "/" остаётся "/"
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <>
      <Header path={path} />
      {path === "/hours" ? <HoursPage /> : <HomePage />}
      <Footer />
    </>
  );
}

export default App;
