import { useEffect, useState } from "react";
import { cardList } from "../../../data.js";
import Column from "../Column/Column.jsx";
import Card from "../Card/Card.jsx";

const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

export default function Main() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timerId);
  }, []);

  const visibleCards = isLoading ? [] : cardList;

  return (
    <main className="main">
      <div className="container">
        <div className="main__block">
          <div className="main__content">
            {statuses.map((status) => (
              <Column
                key={status}
                title={status}
                className={
                  status === "Без статуса"
                    ? "main__column column"
                    : "main__column"
                }
              >
                {visibleCards
                  .filter((card) => card.status === status)
                  .map((card) => (
                    <Card
                      key={card.id}
                      topic={card.topic}
                      title={card.title}
                      date={card.date}
                    />
                  ))}
              </Column>
            ))}
          </div>

          {isLoading ? (
            <p className="main__loading" role="status">
              Данные загружаются
            </p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
