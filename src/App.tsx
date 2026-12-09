import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import HoursPage from "./components/HoursPage";

// App только собирает страницу из готовых компонентов: шапка, содержимое, подвал.
// Данные и состояние живут в самих компонентах, а не здесь.
// Какую страницу показать, решаем по адресу — роутер-библиотеку не подключаем.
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
