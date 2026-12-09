// Какая страница открыта сейчас — по ней подсвечиваем ссылку меню.
interface HeaderProps {
  path: string;
}

// Пункты меню. Для каждого — адрес и подпись.
const links = [
  { href: "/", label: "Каталог" },
  { href: "/hours", label: "Время работы" },
];

// Шапка сайта: логотип, название салона, слоган и меню.
function Header({ path }: HeaderProps) {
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

      <nav className="container header__nav" aria-label="Основное меню">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={
              path === link.href
                ? "header__link header__link--active"
                : "header__link"
            }
            aria-current={path === link.href ? "page" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
