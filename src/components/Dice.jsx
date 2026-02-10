function Dice({ rollDice, disabled }) {
  const handleClick = () => {
    rollDice();
  };

  return (
    <button onClick={handleClick} className="dice" disabled={disabled}>
      Lanzar dado
    </button>
  );
}

export default Dice;
