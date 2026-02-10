import { useState } from "react";
import "../styles/App.scss";
import Header from "./Header";
import Footer from "./Footer";
import { Route, Routes } from "react-router";
import Instructions from "./Instructions";
import Game from "./Game";
import Options from "./Options";
import Galaxy from "./Galaxy";
import Home from "./Home";

function App() {
  const BOARD_END = 6;
  const INITIAL_GOODS = 3;

  const [groguPosition, setGroguPosition] = useState(0);
  const [numberOfCookies, setNumberOfCookies] = useState(INITIAL_GOODS);
  const [numberOfEggs, setNumberOfEggs] = useState(INITIAL_GOODS);
  const [numberOfFrogs, setNumberOfFrogs] = useState(INITIAL_GOODS);
  const [gameStatus, setGameStatus] = useState("En curso");
  const [name, setName] = useState("");
  const [rollCount, setRollCount] = useState(0);

  const ranOut = numberOfCookies === 0 && numberOfEggs === 0 && numberOfFrogs === 0;
  const reachedEnd = groguPosition >= BOARD_END;
  const isGameOver = ranOut || reachedEnd;
  const finalStatus = reachedEnd
    ? "Ganaste, Mando completa la misión"
    : ranOut
      ? "¡¡Grogu se ha comido el cargamento!! Has perdido"
      : gameStatus;
  const progress = Math.min(groguPosition / BOARD_END, 1);

  function rollDice() {
    if (isGameOver) return;

    const diceNumber = Math.floor(Math.random() * 4) + 1;
    setRollCount(prev => prev + 1);

    if (diceNumber === 4) {
      setGroguPosition(prev => prev + 1);
      setGameStatus("Grogu ha avanzado una casilla");
      return;
    }

    if (diceNumber === 1 && numberOfCookies > 0) {
      setNumberOfCookies(prev => prev - 1);
      setGameStatus("Grogu se ha comido una galleta");
      return;
    }
    if (diceNumber === 2 && numberOfEggs > 0) {
      setNumberOfEggs(prev => prev - 1);
      setGameStatus("Grogu se ha comido un huevo");
      return;
    }
    if (diceNumber === 3 && numberOfFrogs > 0) {
      setNumberOfFrogs(prev => prev - 1);
      setGameStatus("Grogu se ha comido una rana");
      return;
    }

    setGameStatus("No ocurrió nada (mercancía agotada para esa tirada)");
  }

  function resetGame() {
    setGroguPosition(0);
    setNumberOfCookies(INITIAL_GOODS);
    setNumberOfEggs(INITIAL_GOODS);
    setNumberOfFrogs(INITIAL_GOODS);
    setGameStatus("En curso");
    setRollCount(0);
  }

  return (
    <div>
      <div className="galaxy-bg" aria-hidden="true">
        <Galaxy
          density={0.9}
          glowIntensity={0.25}
          saturation={0.1}
          hueShift={180}
          twinkleIntensity={0.35}
          rotationSpeed={0.05}
          starSpeed={0.4}
          mouseInteraction
        />
      </div>
      <div className="app-shell">
        <Header />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/game"
              element={
                <Game
                  groguPosition={groguPosition}
                  rollDice={rollDice}
                  gameStatus={finalStatus}
                  numberOfCookies={numberOfCookies}
                  numberOfEggs={numberOfEggs}
                  numberOfFrogs={numberOfFrogs}
                  resetGame={resetGame}
                  name={name}
                  rollCount={rollCount}
                  isGameOver={isGameOver}
                  progress={progress}
                />
              }
            />
            <Route path="/instructions" element={<Instructions />} />
            <Route path="/options" element={<Options name={name} setName={setName} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
