import Board from "./Board";
import Dice from "./Dice";

function Game({
  groguPosition,
  rollDice,
  gameStatus,
  numberOfCookies,
  numberOfEggs,
  numberOfFrogs,
  resetGame,
  name,
  rollCount,
  isGameOver,
  progress
}) {
  const isWin = gameStatus.startsWith("Ganaste");
  const isLose = gameStatus.includes("Has perdido");

  return (
    <div className="game">
      <section className="game__board">
        <div className="card">
          <Board groguPosition={groguPosition} />
          <div className="progress">
            <div className="progress__label">
              Progreso de Grogu
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <div className="progress__bar">
              <div className="progress__fill" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="game__panel">
        <div
          className={`status ${isWin ? "status--win" : ""} ${isLose ? "status--lose" : ""}`}
          aria-live="polite"
        >
          {name ? `${name}, ${gameStatus}` : gameStatus}
        </div>

        <div className="panel__controls">
          <Dice rollDice={rollDice} disabled={isGameOver} />
          <button onClick={resetGame} className="restart-button">
            Reiniciar juego
          </button>
        </div>

        <div className="panel__stats">
          <div className="stat">
            <div className="stat__label">Tiradas</div>
            <div className="stat__value">{rollCount}</div>
          </div>
        </div>

        <div className="goods">
          <h3 className="goods__title">Cargamento</h3>
          <div className="goods__row">
            <span className="goods__emoji">🍪</span>
            <span className="goods__label">Galletas</span>
            <span className="goods__count">{numberOfCookies}</span>
          </div>
          <div className="goods__row">
            <span className="goods__emoji">🥚</span>
            <span className="goods__label">Huevos</span>
            <span className="goods__count">{numberOfEggs}</span>
          </div>
          <div className="goods__row">
            <span className="goods__emoji">🐸</span>
            <span className="goods__label">Ranas</span>
            <span className="goods__count">{numberOfFrogs}</span>
          </div>
        </div>

      </section>
    </div>
  );
}

export default Game;
