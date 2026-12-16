import { Header } from "./widgets/Header";
import { HeroSection } from "./widgets/HeroSection";

export function App() {
  return (
    <div id="top" className="domivka-app">
      <Header />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
