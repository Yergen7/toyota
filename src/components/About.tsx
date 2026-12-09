// Блок «О салоне». Теперь он показывается внутри подвала (Footer).
function About() {
  return (
    <section className="about" id="about">
      <h2 className="about__title">О салоне</h2>
      <p className="about__text">
        Мы продаём автомобили Toyota: от компактной Corolla до легендарного
        Land Cruiser. Это учебный проект, поэтому описания условные.
      </p>
      <ul className="about__list">
        <li>5 моделей в каталоге</li>
        <li>Гарантия и сервис</li>
        <li>Помощь в выборе</li>
      </ul>
    </section>
  );
}

export default About;
