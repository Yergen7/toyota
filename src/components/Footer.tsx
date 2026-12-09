// Подвал сайта (второй коммит, после первой публикации).

// Текущий год считаем один раз при загрузке страницы, а не при каждой перерисовке
const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} Toyota Автосалон. Учебный проект.</p>
      </div>
    </footer>
  );
}

export default Footer;
