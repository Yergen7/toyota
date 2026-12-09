// Шапка сайта: логотип, название салона и слоган.
function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__brand">
          <img
            className="header__logo-img"
            src="/toyota-logo.svg"
            alt="Логотип Toyota"
          />
          <h1 className="header__logo">Toyota Автосалон</h1>
        </div>
        <p className="header__tagline">Стремиться к лучшему</p>
      </div>
    </header>
  );
}

export default Header;
