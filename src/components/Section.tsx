import type { ReactNode } from "react";

// Props компонента: заголовок раздела и всё, что передали ВНУТРЬ тегов <Section>...</Section>.
// Это «внутреннее» содержимое React кладёт в специальное свойство children.
interface SectionProps {
  title: string;
  children: ReactNode;
}

// Раздел страницы: заголовок, а под ним то, что передали внутрь.
// Пример: <Section title="Новинки"><CarList cars={newCars} /></Section>
function Section({ title, children }: SectionProps) {
  return (
    <section className="section">
      <h2 className="section__title">{title}</h2>
      {children}
    </section>
  );
}

export default Section;
