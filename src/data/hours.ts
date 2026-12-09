// Один день в графике работы салона.
export interface WorkDay {
  day: string;       // название дня недели
  dayNumber: number; // номер дня по JavaScript: 0 — воскресенье, 1 — понедельник ... 6 — суббота
  hours: string;     // время работы или слово «Выходной»
}

// График работы (пример для учебного проекта — замените на реальный).
export const workDays: WorkDay[] = [
  { day: "Понедельник", dayNumber: 1, hours: "09:00 – 19:00" },
  { day: "Вторник", dayNumber: 2, hours: "09:00 – 19:00" },
  { day: "Среда", dayNumber: 3, hours: "09:00 – 19:00" },
  { day: "Четверг", dayNumber: 4, hours: "09:00 – 19:00" },
  { day: "Пятница", dayNumber: 5, hours: "09:00 – 19:00" },
  { day: "Суббота", dayNumber: 6, hours: "10:00 – 17:00" },
  { day: "Воскресенье", dayNumber: 0, hours: "Выходной" },
];
