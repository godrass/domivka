import { ThemeToggle } from "../features/theme-toggle/ThemeToggle";
import { Button } from "../shared/ui/Button";
import "./Header.css";

export function Header() {
  return (
    <header className="domivka-header">
      <div className="domivka-header__inner">
        <a href="#top" className="domivka-brand">
          Domivka
        </a>
        <nav className="domivka-nav" aria-label="Основна навігація">
          <a href="#hero" className="domivka-nav__link domivka-nav__link--active">
            Головна
          </a>
          <a href="#catalog" className="domivka-nav__link">
            Тварини
          </a>
          <a href="#how" className="domivka-nav__link">
            Як прихистити
          </a>
        </nav>
        <div className="domivka-header__actions">
          <ThemeToggle />
          <Button variant="primary" size="sm">
            Допомогти
          </Button>
        </div>
      </div>
    </header>
  );
}
