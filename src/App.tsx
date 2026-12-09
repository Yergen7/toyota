import "./App.css";
import Header from "./components/Header";
import CarList from "./components/CarList";
import About from "./components/About";

// Главный компонент: собирает страницу из частей.
function App() {
  return (
    <>
      <Header />
      <main className="container">
        <CarList />
        <About />
      </main>
    </>
  );
}

export default App;
