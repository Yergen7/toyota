import "./App.css";
import Header from "./components/Header";
import CarList from "./components/CarList";
import About from "./components/About";
import Footer from "./components/Footer";

// Главный компонент: собирает страницу из частей.
function App() {
  return (
    <>
      <Header />
      <main className="container">
        <CarList />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
