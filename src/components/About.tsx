// Дополнительный компонент «О салоне» (требование №5 задания).
function About() {
  return (
    <section className="section about" id="about">
      <h2 className="section__title">О салоне</h2>
      <p>
        Мы продаём автомобили Toyota: от компактной Corolla до легендарного
        Land Cruiser. Это учебный проект, поэтому цены и описания условные.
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
