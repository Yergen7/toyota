// Шапка сайта: название салона и короткий слоган.
function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <h1 className="header__logo">Toyota Автосалон</h1>
        <p className="header__tagline">Надёжные автомобили — выберите свой</p>
      </div>
    </header>
  );
}

export default Header;
