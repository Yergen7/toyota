import { workDays } from "../data/hours";

// Номер сегодняшнего дня считаем один раз при загрузке страницы
const today = new Date().getDay();

// Дополнительная страница «Время работы».
function HoursPage() {
  return (
    <main className="container">
      <section className="section">
        <h2 className="section__title">Время работы</h2>
        <p className="hours__lead">
          Ждём вас в автосалоне. Сегодняшний день выделен в таблице.
        </p>

        <table className="hours">
          <tbody>
            {/* Строки таблицы строим из массива через map() */}
            {workDays.map((item) => (
              <tr
                key={item.dayNumber}
                className={
                  item.dayNumber === today ? "hours__row hours__row--today" : "hours__row"
                }
              >
                <th scope="row">{item.day}</th>
                <td>{item.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default HoursPage;
