import About from "./About";

// Подвал сайта: сверху блок «О салоне», ниже — строка с копирайтом.

// Текущий год считаем один раз при загрузке страницы, а не при каждой перерисовке
const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <About />
        <p className="footer__copy">© {year} Toyota Автосалон. Учебный проект.</p>
      </div>
    </footer>
  );
}

export default Footer;
