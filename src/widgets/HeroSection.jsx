import heroImg from "../assets/hero.png";
import { Badge } from "../shared/ui/Badge";
import { Button } from "../shared/ui/Button";
import { Card } from "../shared/ui/Card";
import { Input } from "../shared/ui/Input";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <section id="hero" className="domivka-hero">
      <div className="domivka-hero__inner">
        <div className="domivka-hero__content">
          <Badge tone="accent">Ужгород • Притулок «Барбос»</Badge>
          <h1 className="domivka-hero__title">
            Теплий дім для тих, хто чекає на свій шанс
          </h1>
          <p className="domivka-hero__subtitle">
            Сервіс знайомства з тваринами та підтримки притулку: оберіть улюбленця,
            залиште заявку або допоможіть кормом і речами.
          </p>

          <form
            className="domivka-hero__search"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              aria-label="Пошук тварини за ім'ям або породою"
              placeholder="Ім'я або порода (наприклад, кіт чи пес)"
            />
            <Button type="submit" variant="primary">
              Знайти
            </Button>
          </form>

          <div className="domivka-hero__actions">
            <Button variant="secondary" type="button">
              Як прихистити
            </Button>
          </div>
        </div>

        <div className="domivka-hero__media">
          <img
            src={heroImg}
            alt="Тварина з притулку Domivka в очікуванні родини"
            className="domivka-hero__img"
          />
          <Card variant="muted">
            <Badge tone="muted">Актуально</Badge>
            <p className="domivka-hero__card-text">
              Вакциновані коти й собаки в Ужгороді шукають відповідальну родину.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
