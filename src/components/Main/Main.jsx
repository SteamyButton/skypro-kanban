import Column from '../Column/Column.jsx'
import Card from '../Card/Card.jsx'

export default function Main() {
  return (
    <main className="main">
      <div className="container">
        <div className="main__block">
          <div className="main__content">
            <Column title="Без статуса" className="main__column column">
              <Card color="_orange" category="Web Design" />
              <Card color="_green" category="Research" />
              <Card color="_orange" category="Web Design" />
              <Card color="_purple" category="Copywriting" />
              <Card color="_orange" category="Web Design" />
            </Column>
            <Column title="Нужно сделать" className="main__column">
              <Card color="_green" category="Research" />
            </Column>
            <Column title="В работе" className="main__column">
              <Card color="_green" category="Research" />
              <Card color="_purple" category="Copywriting" />
              <Card color="_orange" category="Web Design" />
            </Column>
            <Column title="Тестирование" className="main__column">
              <Card color="_green" category="Research" />
            </Column>
            <Column title="Готово" className="main__column">
              <Card color="_green" category="Research" />
            </Column>
          </div>
        </div>
      </div>
    </main>
  )
}